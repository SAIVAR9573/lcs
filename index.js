import express from 'express'

const app = express()
const PORT = process.env.PORT || 3000

app.get('/', (req, res) => {
  res.send('Unique Paths API is running')
})

app.get('/unique-paths/:m/:n', (req, res) => {
  const m = parseInt(req.params.m)
  const n = parseInt(req.params.n)

  if (m <= 0 || n <= 0) {
    return res.status(400).json({
      error: 'm and n must be positive integers'
    })
  }

  let dp = Array.from({ length: m }, () => Array(n).fill(0))

  for (let i = 0; i < m; i++) dp[i][0] = 1
  for (let j = 0; j < n; j++) dp[0][j] = 1

  for (let i = 1; i < m; i++) {
    for (let j = 1; j < n; j++) {
      dp[i][j] = dp[i - 1][j] + dp[i][j - 1]
    }
  }

  res.json({
    m,
    n,
    uniquePaths: dp[m - 1][n - 1]
  })
})

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
})
