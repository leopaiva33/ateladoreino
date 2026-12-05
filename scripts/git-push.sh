#!/usr/bin/env bash
# Envia ao GitHub os commits que um workflow acabou de gravar, tentando de novo quando outro
# workflow enviou algo ao mesmo branch nesse meio-tempo (push recusado com "fetch first").
# Vários workflows gravam no main em horários próximos; sem isto, o segundo falhava.
# Conflito de verdade (os dois mexeram no mesmo arquivo) não se resolve sozinho: aborta e falha.
# Uso, no lugar de "git pull --rebase" + "git push":  bash scripts/git-push.sh
set -u
for tentativa in 1 2 3 4 5; do
  if ! git pull --rebase --no-tags --quiet; then
    git rebase --abort 2>/dev/null
    echo "::error::Conflito ao juntar com o branch remoto; nada foi enviado."
    exit 1
  fi
  if git push --quiet; then
    echo "Enviado (tentativa ${tentativa})."
    exit 0
  fi
  espera=$((tentativa * 5 + RANDOM % 5))
  echo "Push recusado (outro workflow enviou antes). Nova tentativa em ${espera}s."
  sleep "$espera"
done
echo "::error::Não consegui enviar depois de 5 tentativas."
exit 1
