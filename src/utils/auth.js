const normalizeRole = (user) => {
  const role = user?.role || ""
  return role.toLowerCase()
}

module.exports = { normalizeRole }
