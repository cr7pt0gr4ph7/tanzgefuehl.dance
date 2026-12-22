/** Removes the spam protection from the addresses rendered by `MailLink.astro`. */
document.querySelectorAll<HTMLAnchorElement>("a.mail-link").forEach((link) => {
  link.href = link.href.replace("REMOVETHISTEXTBEFORESENDING", "");
});
