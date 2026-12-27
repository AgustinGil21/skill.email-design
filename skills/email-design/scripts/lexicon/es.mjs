// Generic Spanish marketing and AI phrases. Each entry: [regular expression source, why it is a problem].
// Matched as whole words, case-insensitive. A match is a question for the writer, not a verdict.
export default [
  ['potenci[aá] tu', 'Hype verb: say the concrete result'],
  ['revoluciona(?:r|mos)?', 'Grandiose promise'],
  ['sin fisuras', 'Filler: say what integrates with what'],
  ['de pr[oó]xima generaci[oó]n', 'Marketing filler'],
  ['de vanguardia', 'Marketing filler'],
  ['de clase mundial', 'Marketing filler'],
  ['soluci[oó]n integral', 'Empty category: say what it does'],
  ['todo en uno', 'Filler: say what it combines'],
  ['el futuro de', 'Empty headline'],
  ['en el mundo actual', 'Filler'],
  ['desbloque[aá]', 'Trendy verb: say what the person can now do'],
  ['llev[aá] tu .{1,20} al siguiente nivel', 'Stock phrase'],
  ['no es solo .{1,40}, es', 'Generic rhetorical structure'],
  // Email
  ["espero que (?:este (?:correo|email|mensaje) te|est[eé]s) (?:encuentre )?bien", "No dice nada: empezar por el motivo"],
  ["no te lo pierdas", "Presión sin un dato: dar la fecha o la cantidad"],
  ["[uú]ltima oportunidad", "Solo es cierta una vez: dar fecha y hora de cierre"],
  ["estimad[oa] cliente", "Suena a phishing: usar el nombre o ningún saludo"],
  ["estamos (?:muy )?(?:emocionad|entusiasmad|encantad)[oa]s", "Habla del remitente: decir qué cambia para quien lee"],
  ['exitosamente|con [eé]xito', 'Relleno: si ocurrió, salió bien'],
  ['hac[eé](?:r)? clic en (?:el bot[oó]n|el enlace) (?:de abajo|a continuaci[oó]n|siguiente)|haga clic en (?:el bot[oó]n|el enlace) (?:de abajo|a continuaci[oó]n|siguiente)', 'Narra lo obvio: el botón ya lo dice'],
  ['(?<!(?:la|de|una) )bienvenid[oa]s?', 'Supone un género: «Le damos la bienvenida», o empezar por la noticia'],
  ['(?:fue|fuiste|ha sido|has sido) (?:invitad|convocad|agregad|a[nñ]adid|asignad|seleccionad)[oa]', 'Supone un género si habla de una persona: «Recibió una invitación», «Figura en la convocatoria»'],
];
