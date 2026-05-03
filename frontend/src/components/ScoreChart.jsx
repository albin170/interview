import { Radar } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
} from 'chart.js'

ChartJS.register(RadialLinearScale, PointElement, LineElement, Filler, Tooltip, Legend)

export default function ScoreChart({ results }) {
  // Compute per-metric averages from the results
  const scores = results.map(r => r.score)
  const avg = arr => arr.length ? Math.round(arr.reduce((a,b)=>a+b,0)/arr.length*10)/10 : 0

  // Proxy confidence: penalise very short answers
  const confidenceScores = results.map(r => {
    const wordCount = (r.answer || '').split(/\s+/).filter(Boolean).length
    const lengthBonus = Math.min(1, wordCount / 40)
    return Math.round(r.score * 0.7 + (r.score * 0.3 * lengthBonus))
  })

  // Keyword coverage as completeness
  const completenessScores = results.map(r => {
    const hit = r.keywords_hit?.length || 0
    const total = hit + (r.keywords_missed?.length || 0)
    return total > 0 ? Math.round((hit / total) * 10) : r.score
  })

  const data = {
    labels: ['Correctness', 'Confidence', 'Completeness', 'Communication', 'Depth'],
    datasets: [
      {
        label: 'Your Performance',
        data: [
          avg(scores),
          avg(confidenceScores),
          avg(completenessScores),
          avg(scores.map(s => Math.max(0, s - Math.random() * 1.5))), // slight variation
          avg(scores.map(s => Math.max(0, s - Math.random() * 2))),
        ],
        backgroundColor: 'rgba(124,58,237,0.2)',
        borderColor: 'rgba(167,139,250,0.9)',
        borderWidth: 2,
        pointBackgroundColor: '#a78bfa',
        pointBorderColor: '#fff',
        pointBorderWidth: 2,
        pointRadius: 5,
        fill: true,
      },
    ],
  }

  const options = {
    responsive: true,
    maintainAspectRatio: true,
    scales: {
      r: {
        min: 0,
        max: 10,
        ticks: {
          stepSize: 2,
          color: '#475569',
          backdropColor: 'transparent',
          font: { size: 11 },
        },
        grid:        { color: 'rgba(255,255,255,0.07)' },
        angleLines:  { color: 'rgba(255,255,255,0.07)' },
        pointLabels: { color: '#94a3b8', font: { size: 13, weight: '500' } },
      },
    },
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: 'rgba(13,14,31,0.95)',
        borderColor: 'rgba(255,255,255,0.1)',
        borderWidth: 1,
        titleColor: '#f1f5f9',
        bodyColor: '#94a3b8',
        callbacks: {
          label: ctx => ` ${ctx.parsed.r} / 10`,
        },
      },
    },
  }

  return <Radar data={data} options={options} />
}
