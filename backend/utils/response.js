function sendSuccess(res, data, message, status = 200) {
  return res.status(status).json({
    success: true,
    message,
    data
  });
}

module.exports = { sendSuccess };
