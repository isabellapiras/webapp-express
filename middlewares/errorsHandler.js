function errorsHandler(err, req, res, next) {
  if (err.status === 401) {
    return res.status(401).json({ error: "The request is not authorized" });
  }
  console.error(err);

  res.status(500);
  res.json({
    error: "Something went wrong",
  });
}

export default errorsHandler;
