export async function getJobs() {
  const result = await pool.query(
    `
    SELECT *
    FROM jobs
    ORDER BY priority DESC, created_at DESC
    `
  );

  return result.rows;
}

export async function getJobById(id: string) {
  const result = await pool.query(
    `
    SELECT *
    FROM jobs
    WHERE id = $1
    `,
    [id]
  );

  return result.rows[0] ?? null;
}

export async function deleteJob(id: string) {
  const result = await pool.query(
    `
    DELETE FROM jobs
    WHERE id = $1
    RETURNING *
    `,
    [id]
  );

  return result.rows[0] ?? null;
}