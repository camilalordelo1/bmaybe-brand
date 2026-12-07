#!/usr/bin/env bash
set -euo pipefail
umask 077
pasta=${MAYBE_BACKUP_DIRECTORY:-/srv/beauty/data}
test -d "$pasta"
mapfile -t arquivos < <(find "$pasta" -maxdepth 1 -type f -name 'beautymaybe_operational.db.backup-*' -printf '%f\n' | grep -E '^beautymaybe_operational\.db\.backup-[0-9]{4}-[0-9]{2}-[0-9]{2}T[0-9]{2}-[0-9]{2}-[0-9]{2}-[0-9]{3}Z$' | sort -r)
compactados=0
for nome in "${arquivos[@]:2}"; do
 [[ "$nome" =~ ^beautymaybe_operational\.db\.backup-[0-9]{4}-[0-9]{2}-[0-9]{2}T[0-9]{2}-[0-9]{2}-[0-9]{2}-[0-9]{3}Z$ ]] || continue
 origem="$pasta/$nome"
 test -f "$origem" && test ! -L "$origem" || continue
 temporario="$origem.gz.tmp.$$"
 if [ -e "$origem.gz" ]; then
  esperado=$(sha256sum "$origem" | cut -d ' ' -f 1)
  obtido=$(gzip -dc "$origem.gz" | sha256sum | cut -d ' ' -f 1)
  test "$esperado" = "$obtido" || { printf 'Cópias diferentes: %s. Originais preservados.\n' "$nome" >&2; exit 1; }
 else
  nice -n 15 gzip -1 -n -c "$origem" > "$temporario"
  gzip -t "$temporario"
  esperado=$(sha256sum "$origem" | cut -d ' ' -f 1)
  obtido=$(gzip -dc "$temporario" | sha256sum | cut -d ' ' -f 1)
  test "$esperado" = "$obtido" || { rm -f "$temporario"; printf 'Verificação falhou. Original preservado: %s\n' "$nome" >&2; exit 1; }
  ln "$temporario" "$origem.gz"
  rm -f "$temporario"
 fi
 # Only exact backup filenames are replaced by verified, reversible gzip copies.
 rm -- "$origem"
 compactados=$((compactados+1))
done
printf 'Backups compactados e conferidos: %s. Banco ativo e dois backups mais recentes preservados sem compactação.\n' "$compactados"
printf 'Para restaurar uma cópia antiga, use gzip -dk ARQUIVO.gz antes do procedimento de recuperação.\n'
du -sh "$pasta"
df -h /
