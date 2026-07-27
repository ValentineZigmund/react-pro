import { RegistrationWidget } from 'widgets/registration'
import { SubscriptionWidget } from 'widgets/subscription'

export function RegistrationPage() {
  return (
    <div>
      <h1>This is registration page</h1>
      <RegistrationWidget />
      <SubscriptionWidget />
    </div>
  )
}