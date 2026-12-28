import { useState, useRef } from "react";
import { CONFIG, waLink, openWhatsApp } from "../config";
import { CONTACT_REASONS } from "../data/content";
import { Reveal } from "./Reveal";

const VALIDATION_RULES = {
  nombre: (v) => v.trim().length >= 2 || "Contanos tu nombre (mínimo 2 letras).",
  motivo: (v) => Boolean(v) || "Elegí un motivo de consulta.",
  mensaje: (v) => v.trim().length >= 10 || "Escribí un mensaje de al menos 10 caracteres.",
};

const INITIAL_VALUES = {
  nombre: "",
  motivo: "",
  mensaje: "",
  incluir: true,
};

export function ContactSection({ cartCount, formatCartText }) {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState({ type: "", text: "" });

  const fieldRefs = useRef({});

  const validateField = (name, val) => {
    const rule = VALIDATION_RULES[name];
    if (!rule) return true;
    const res = rule(val);
    return res === true ? "" : res;
  };

  const handleChange = (e) => {
    const { name, type, checked, value } = e.target;
    const nextValue = type === "checkbox" ? checked : value;
    setValues((prev) => ({ ...prev, [name]: nextValue }));

    if (name in VALIDATION_RULES && (touched[name] || type === "select-one")) {
      setTouched((prev) => ({ ...prev, [name]: true }));
      setErrors((prev) => ({ ...prev, [name]: validateField(name, nextValue) }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    if (name in VALIDATION_RULES && value !== "") {
      setTouched((prev) => ({ ...prev, [name]: true }));
      setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const fieldNames = Object.keys(VALIDATION_RULES);
    const nextErrors = {};
    const nextTouched = {};
    let firstInvalid = null;

    fieldNames.forEach((name) => {
      nextTouched[name] = true;
      const err = validateField(name, values[name]);
      nextErrors[name] = err;
      if (err && !firstInvalid) firstInvalid = name;
    });

    setTouched(nextTouched);
    setErrors(nextErrors);

    if (firstInvalid) {
      setStatus({ type: "error", text: "Revisá los campos marcados." });
      fieldRefs.current[firstInvalid]?.focus();
      return;
    }

    let msg = `¡Hola ${CONFIG.brand}! 🍄 Soy ${values.nombre.trim()}.\nMotivo: ${values.motivo}\n\n${values.mensaje.trim()}`;
    if (values.incluir && cartCount > 0) {
      msg += `\n\nProductos que me interesan:\n${formatCartText()}`;
    }

    openWhatsApp(msg);
    setStatus({ type: "ok", text: "¡Listo! Abrimos WhatsApp con tu mensaje." });
    setValues(INITIAL_VALUES);
    setErrors({});
    setTouched({});
  };

  const getInputClasses = (name, extra = "") => {
    const hasError = touched[name] && Boolean(errors[name]);
    const isValid = touched[name] && !errors[name];
    let stateClass =
      "border-ink/16 hover-fine:border-ink/32 focus:border-amber focus:shadow-[0_0_0_4px_rgba(212,140,62,0.24)]";
    if (hasError) {
      stateClass = "border-danger focus:border-danger focus:shadow-[0_0_0_4px_rgba(255,122,122,0.22)]";
    } else if (isValid) {
      stateClass =
        "border-moss-light/65 hover-fine:border-moss-light focus:border-amber focus:shadow-[0_0_0_4px_rgba(212,140,62,0.24)]";
    }
    return `min-h-[50px] w-full rounded-[12px] border-[1.5px] bg-bg px-4 py-3 text-ink placeholder:text-[#8b8172] transition-[border-color,box-shadow] duration-[180ms] ease-ui-out focus:outline-none ${stateClass} ${extra}`;
  };

  return (
    <section id="contacto" aria-labelledby="contacto-title" className="contact-bg py-[clamp(4rem,9vw,6.75rem)]">
      <div className="mx-auto grid w-[min(100%-2rem,1180px)] items-center gap-10 min-[900px]:grid-cols-[1fr_1.15fr]">
        <Reveal className="mx-auto w-full max-w-[580px] min-[900px]:mx-0 min-[900px]:max-w-none">
          <div className="mx-auto mb-[clamp(2rem,5vw,3.25rem)] max-w-[720px] text-center min-[900px]:ml-0 min-[900px]:text-left">
            <p className="inline-flex items-center justify-center gap-2 rounded-full border border-amber-light/35 bg-amber-light/[0.08] px-4 py-[0.45rem] font-mono text-[0.76rem] leading-[1.2] font-semibold tracking-[0.13em] text-amber-light uppercase">
              Contacto
            </p>
            <h2
              id="contacto-title"
              className="mt-[0.9rem] mb-3 font-brand text-[clamp(1.95rem,5.2vw,3.05rem)] tracking-[-0.02em]"
            >
              Hablemos sobre tu consulta
            </h2>
            <p className="text-muted">
              Consultanos por stock de cosecha fresca, dobles extractos, conservas regionales o asesoramiento sobre
              nuestros hongos y tinturas madre.
            </p>
          </div>

          <ul className="grid gap-3">
            <li>
              <a
                href={waLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 rounded-[12px] border border-line bg-surface/82 px-[1.05rem] py-[0.95rem] no-underline transition-[transform,border-color] duration-[180ms] ease-ui-out hover-fine:translate-x-1 hover-fine:border-amber-light active:scale-[0.98]"
              >
                <span className="grid h-[46px] w-[46px] flex-none place-items-center rounded-full bg-amber/16 text-[1.28rem] text-amber-light">
                  <i className="fa-brands fa-whatsapp" aria-hidden="true" />
                </span>
                <span>
                  <strong className="text-ink">WhatsApp · {CONFIG.whatsappDisplay}</strong>
                  <small className="block text-[0.85rem] text-muted">Respuesta directa desde Concarán</small>
                </span>
              </a>
            </li>
            <li>
              <a
                href={CONFIG.instagramFungi}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 rounded-[12px] border border-line bg-surface/82 px-[1.05rem] py-[0.95rem] no-underline transition-[transform,border-color] duration-[180ms] ease-ui-out hover-fine:translate-x-1 hover-fine:border-amber-light active:scale-[0.98]"
              >
                <span className="grid h-[46px] w-[46px] flex-none place-items-center rounded-full bg-amber/16 text-[1.28rem] text-amber-light">
                  <i className="fa-brands fa-instagram" aria-hidden="true" />
                </span>
                <span>
                  <strong className="text-ink">@fungi.concaran_adaptogenos</strong>
                  <small className="block text-[0.85rem] text-muted">Cosechas, recetas y novedades</small>
                </span>
              </a>
            </li>
            <li>
              <a
                href={CONFIG.instagramSimbiosis}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 rounded-[12px] border border-line bg-surface/82 px-[1.05rem] py-[0.95rem] no-underline transition-[transform,border-color] duration-[180ms] ease-ui-out hover-fine:translate-x-1 hover-fine:border-amber-light active:scale-[0.98]"
              >
                <span className="grid h-[46px] w-[46px] flex-none place-items-center rounded-full bg-amber/16 text-[1.28rem] text-amber-light">
                  <i className="fa-solid fa-seedling" aria-hidden="true" />
                </span>
                <span>
                  <strong className="text-ink">@simbiosis.geo</strong>
                  <small className="block text-[0.85rem] text-muted">Proyecto hermano · Concarán</small>
                </span>
              </a>
            </li>
          </ul>
        </Reveal>

        <Reveal className="mx-auto w-full max-w-[580px] min-[900px]:mx-0 min-[900px]:max-w-none">
          <form
            id="contact-form"
            noValidate
            onSubmit={handleSubmit}
            className="grid gap-[1.1rem] rounded-[20px] border border-line bg-surface p-[clamp(1.35rem,4vw,2.1rem)] shadow-card"
          >
            <h3 className="font-brand text-[1.45rem]">Escribinos</h3>

            <div className="grid gap-[0.4rem]">
              <label htmlFor="f-nombre" className="text-[0.95rem] font-semibold">
                Nombre <span className="text-amber-light" aria-hidden="true">*</span>
              </label>
              <input
                ref={(el) => {
                  fieldRefs.current.nombre = el;
                }}
                id="f-nombre"
                name="nombre"
                type="text"
                autoComplete="name"
                required
                placeholder="¿Cómo te llamás?"
                value={values.nombre}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-invalid={touched.nombre ? String(Boolean(errors.nombre)) : undefined}
                aria-describedby="err-nombre"
                className={getInputClasses("nombre")}
              />
              {touched.nombre && errors.nombre ? (
                <p id="err-nombre" className="flex items-center gap-[0.4rem] text-[0.88rem] text-danger">
                  <i className="fa-solid fa-circle-exclamation" aria-hidden="true" />
                  <span>{errors.nombre}</span>
                </p>
              ) : (
                <p id="err-nombre" className="hidden" />
              )}
            </div>

            <div className="grid gap-[0.4rem]">
              <label htmlFor="f-motivo" className="text-[0.95rem] font-semibold">
                Motivo <span className="text-amber-light" aria-hidden="true">*</span>
              </label>
              <select
                ref={(el) => {
                  fieldRefs.current.motivo = el;
                }}
                id="f-motivo"
                name="motivo"
                required
                value={values.motivo}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-invalid={touched.motivo ? String(Boolean(errors.motivo)) : undefined}
                aria-describedby="err-motivo"
                className={getInputClasses("motivo", "select-chevron cursor-pointer pr-11")}
              >
                <option value="" className="bg-surface text-ink">
                  Elegí una opción
                </option>
                {CONTACT_REASONS.map((reason) => (
                  <option key={reason} value={reason} className="bg-surface text-ink">
                    {reason}
                  </option>
                ))}
              </select>
              {touched.motivo && errors.motivo ? (
                <p id="err-motivo" className="flex items-center gap-[0.4rem] text-[0.88rem] text-danger">
                  <i className="fa-solid fa-circle-exclamation" aria-hidden="true" />
                  <span>{errors.motivo}</span>
                </p>
              ) : (
                <p id="err-motivo" className="hidden" />
              )}
            </div>

            <div className="grid gap-[0.4rem]">
              <label htmlFor="f-mensaje" className="text-[0.95rem] font-semibold">
                Mensaje <span className="text-amber-light" aria-hidden="true">*</span>
              </label>
              <textarea
                ref={(el) => {
                  fieldRefs.current.mensaje = el;
                }}
                id="f-mensaje"
                name="mensaje"
                required
                maxLength={600}
                placeholder="Contanos qué estás buscando o desde dónde nos escribís…"
                value={values.mensaje}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-invalid={touched.mensaje ? String(Boolean(errors.mensaje)) : undefined}
                aria-describedby="err-mensaje hint-mensaje"
                className={getInputClasses("mensaje", "min-h-[130px] resize-y")}
              />
              <div className="flex justify-between gap-4">
                {touched.mensaje && errors.mensaje ? (
                  <p id="err-mensaje" className="flex items-center gap-[0.4rem] text-[0.88rem] text-danger">
                    <i className="fa-solid fa-circle-exclamation" aria-hidden="true" />
                    <span>{errors.mensaje}</span>
                  </p>
                ) : (
                  <p id="err-mensaje" className="hidden" />
                )}
                <p id="hint-mensaje" className="ml-auto font-mono text-[0.8rem] text-muted tabular-nums">
                  {values.mensaje.length}/600
                </p>
              </div>
            </div>

            {cartCount > 0 ? (
              <label className="flex cursor-pointer items-start gap-[0.7rem] text-[0.95rem] text-[#ded6c9]">
                <input
                  type="checkbox"
                  name="incluir"
                  checked={values.incluir}
                  onChange={handleChange}
                  className="mt-[0.15rem] h-5 w-5 flex-none accent-amber"
                />
                <span>
                  Incluir los productos de mi consulta (<span className="tabular-nums">{cartCount}</span>)
                </span>
              </label>
            ) : null}

            <button
              type="submit"
              className="inline-flex min-h-[54px] w-full items-center justify-center gap-2.5 rounded-full border-[1.5px] border-transparent bg-amber px-[1.8rem] py-[0.9rem] text-[1.03rem] font-semibold tracking-[0.015em] text-on-accent transition-[transform,background-color,box-shadow] duration-[160ms] ease-ui-out hover-fine:-translate-y-0.5 hover-fine:bg-amber-light hover-fine:shadow-[0_10px_28px_rgba(212,140,62,0.32)] active:scale-[0.97]"
            >
              <i className="fa-brands fa-whatsapp" aria-hidden="true" /> Enviar por WhatsApp
            </button>

            <p
              id="form-status"
              role="status"
              aria-live="polite"
              className={`min-h-[1.2em] text-center font-semibold ${
                status.type === "error"
                  ? "text-danger"
                  : status.type === "ok"
                    ? "text-moss-light"
                    : ""
              }`}
            >
              {status.text}
            </p>
            <p className="-mt-2.5 text-center text-[0.85rem] text-muted">
              Se abrirá WhatsApp con tu mensaje listo para enviar.
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
