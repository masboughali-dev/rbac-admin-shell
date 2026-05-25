export function hasPermission(user, permission) {
  if (!permission) {
    return true
  }

  if (!user?.permissions) {
    return false
  }

  return user.permissions.includes(permission)
}

export function canAccessRoute(user, route) {
  if (!route) {
    return false
  }

  if (route.public) {
    return true
  }

  return hasPermission(user, route.permission)
}
