import type { Access, FieldAccess } from 'payload'

export const anyone: Access = () => true

export const isLoggedIn: Access = ({ req }) => Boolean(req.user)

export const isLoggedInField: FieldAccess = ({ req }) => Boolean(req.user)

export const isOwner: Access = ({ req }) => req.user?.role === 'owner'

export const isOwnerField: FieldAccess = ({ req }) => req.user?.role === 'owner'

export const isOwnerOrSelf: Access = ({ req }) => {
  if (!req.user) return false
  if (req.user.role === 'owner') return true
  return { id: { equals: req.user.id } }
}
