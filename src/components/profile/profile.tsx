import { Container } from '../shared/container/container'
import { PageHeader } from '../shared/page-header/page-header'
import { ProfileInfo } from './profile-info/profile-info'
import { ProfileMarks } from './profile-marks/profile-marks'

const Profile = () => {
  return (
    <section className="w-full pb-8">
      <Container>
        <PageHeader title="Profile" />
        <ProfileInfo />
        <ProfileMarks />
      </Container>
    </section>
  )
}

export { Profile }
