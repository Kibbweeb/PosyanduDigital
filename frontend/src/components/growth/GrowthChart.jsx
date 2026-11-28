import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
} from 'recharts'
import { getReference } from '../../utils/stuntingCalculator'

export default function GrowthChart({ records, gender }) {
  if (!records.length) return null

  const data = records.map((r) => {
    const ref = getReference(gender, r.ageMonths)
    return {
      usia: r.ageMonths,
      tinggi: r.height,
      median: Math.round(ref.median * 10) / 10,
      batas: Math.round(ref.minus2 * 10) / 10,
    }
  })

  return (
    <div className="h-72 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 8, right: 12, bottom: 8, left: -12 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
          <XAxis dataKey="usia" tick={{ fontSize: 12 }} unit=" bln" />
          <YAxis domain={['auto', 'auto']} tick={{ fontSize: 12 }} unit=" cm" />
          <Tooltip />
          <Legend wrapperStyle={{ fontSize: 12 }} />
          <Line type="monotone" dataKey="median" name="Rata-rata usia" stroke="#6B7280" strokeDasharray="5 5" dot={false} />
          <Line type="monotone" dataKey="batas" name="Batas pendek (-2 SD)" stroke="#D97706" strokeDasharray="5 5" dot={false} />
          <Line type="monotone" dataKey="tinggi" name="Tinggi anak" stroke="#15803D" strokeWidth={3} dot={{ r: 4 }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}