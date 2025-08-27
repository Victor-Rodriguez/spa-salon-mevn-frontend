import { parse, formatISO, parseISO, format } from "date-fns";
import es from "date-fns/locale/es";

export function convertToISO(strDate) {
  const newDate = parse(strDate, "dd/MM/yyyy", new Date()); //Formato que utiliza MongoDB
  return formatISO(newDate);
}

export function displayDate(date) {
  const newDate = parseISO(date);
  return format(newDate, "PPPP", { locale: es });
}

export function convertToDDMMYYYY(date) {
  return format(parseISO(date), "dd/MM/yyyy");
} 