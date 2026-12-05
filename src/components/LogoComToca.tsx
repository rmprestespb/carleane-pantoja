import logoLotus from "../assets/logo-lotus.webp";
import logoLotusNatal from "../assets/logo-lotus-natal.webp";
import { natalAtivo } from "../lib/natal";

/**
 * Logo (lótus). No Natal usa a versão com a toca de Papai Noel (arte enviada
 * pela Agência Kaeth, sem alterações no desenho — só o fundo foi tornado
 * transparente). O círculo da logo fica exatamente no mesmo lugar e tamanho.
 */
export function LogoComToca() {
  const natal = natalAtivo();
  return (
    <span className="relative inline-block h-10 w-10 shrink-0">
      <img
        src={logoLotus}
        alt=""
        width={40}
        height={40}
        className={natal ? "h-10 w-10 rounded-xl opacity-0" : "h-10 w-10 rounded-xl"}
      />
      {natal && (
        <img
          src={logoLotusNatal}
          alt=""
          width={46}
          height={51}
          className="pointer-events-none absolute left-[-0.2px] top-[-14px] max-w-none"
          style={{ width: 46, height: 51 }}
        />
      )}
    </span>
  );
}
