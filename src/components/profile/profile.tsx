import { ProfileHeader } from './profile-header/profile-header'
import { ProfileInfo } from './profile-info/profile-info'
import { ProfileMarks } from './profile-marks/profile-marks'

const Profile = () => {
  return (
    <section className="w-full pb-8">
      <ProfileHeader />
      <ProfileInfo />
      <ProfileMarks />
    </section>
  )
}

export { Profile }
