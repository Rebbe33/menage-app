// Dates en heure LOCALE (et non UTC) : le jour bascule bien à minuit chez toi.
const pad = (n) => String(n).padStart(2, '0')

export const versDateStr = (d) =>
  `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`

export const aujourdhui = () => versDateStr(new Date())

// 'YYYY-MM-DD' -> Date à midi local (évite les décalages d'heure d'été/hiver)
export const parseDate = (s) => {
  const [y, m, d] = s.split('-').map(Number)
  return new Date(y, m - 1, d, 12)
}
