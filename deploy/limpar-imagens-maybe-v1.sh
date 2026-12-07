#!/usr/bin/env bash
set -euo pipefail
umask 077
app=beauty-maybe-app-1
test "$(docker inspect "$app" --format '{{.State.Running}}')" = true
atual=$(docker inspect "$app" --format '{{.Config.Image}}')
case "$atual" in beauty-maybe-app:*) ;; *) printf 'Imagem atual desconhecida. Nenhuma limpeza realizada.\n' >&2; exit 1;; esac
anterior="beauty-maybe-app:antes-${atual#beauty-maybe-app:}"
docker image inspect "$anterior" >/dev/null 2>&1 || { printf 'Imagem anterior não encontrada: %s. Nenhuma limpeza realizada.\n' "$anterior" >&2; exit 1; }
ids_em_uso=$(docker ps -q | xargs -r docker inspect --format '{{.Image}}')
id_anterior=$(docker image inspect "$anterior" --format '{{.Id}}')
registro="${MAYBE_CLEAN_REPORT_ROOT:-/root}/maybe-limpeza-$(date +%Y%m%d-%H%M%S)"
mkdir -m 700 "$registro"
docker image ls --no-trunc > "$registro/imagens-antes.txt"
docker system df > "$registro/espaco-antes.txt"
printf 'Preservando a aplicação em uso e a recuperação: %s\n' "$anterior"
removidas=0
while read -r nome id_imagem; do
 case "$nome" in beauty-maybe-app:*|bmaybe-app-backup:*) ;; *) continue;; esac
 if printf '%s\n%s\n' "$ids_em_uso" "$id_anterior" | grep -Fxq "$id_imagem"; then continue; fi
 if docker image rm "$nome" >> "$registro/limpeza.log" 2>&1; then removidas=$((removidas+1)); else printf 'Mantida por dependência do Docker: %s\n' "$nome"; fi
done < <(docker image ls --no-trunc --format '{{.Repository}}:{{.Tag}} {{.ID}}')
docker builder prune --all --force >> "$registro/limpeza.log" 2>&1
test "$(docker inspect "$app" --format '{{.State.Running}}')" = true
printf 'Referências antigas removidas: %s. Dados e volumes preservados.\n' "$removidas"
printf 'Relatório: %s\n' "$registro"
df -h /
docker system df
printf '\nTamanho das pastas de dados para avaliar backups:\n'
du -xhd1 /srv/beauty/data 2>/dev/null | sort -h || true
