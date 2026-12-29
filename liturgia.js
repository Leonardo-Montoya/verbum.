// Orientación litúrgica aproximada por fecha. Para celebraciones y lecturas concretas,
 // consulta siempre el calendario oficial de tu diócesis o una fuente litúrgica católica.
function obtenerTiempoLiturgico(fecha = new Date()) {
  const año = fecha.getFullYear();
  const pascua = calcularPascua(año);
  const diasDesdePascua = Math.round((fecha - pascua) / 86400000);
  const mes = fecha.getMonth();
  const dia = fecha.getDate();

  if (diasDesdePascua >= -7 && diasDesdePascua <= 49) return "Tiempo de Pascua";
  if (diasDesdePascua >= -46 && diasDesdePascua < -7) return "Cuaresma";
  if (diasDesdePascua >= 50 && diasDesdePascua <= 56) return "Pentecostés";
  if ((mes === 11 && dia >= 27) || (mes === 0 && dia <= 12)) return "Tiempo de Navidad";
  if ((mes === 11 && dia >= 1 && dia <= 26)) return "Tiempo de Adviento (aproximado)";
  if (mes === 0 && dia <= 6) return "Tiempo de Navidad";
  return "Tiempo Ordinario (orientativo)";
}
function calcularPascua(año) {
  const a=año%19,b=Math.floor(año/100),c=año%100,d=Math.floor(b/4),e=b%4,f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3),h=(19*a+b-d-g+15)%30,i=Math.floor(c/4),k=c%4,l=(32+2*e+2*i-h-k)%7,m=Math.floor((a+11*h+22*l)/451),mes=Math.floor((h+l-7*m+114)/31)-1,dia=((h+l-7*m+114)%31)+1;
  return new Date(año,mes,dia);
}