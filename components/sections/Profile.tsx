import Image from '@/components/primitives/SiteImage'
import Link from 'next/link'
import SocialIcon from '@/components/primitives/SocialIcon'

function initials(name: string) {
  return name.split(/\s+/).map((w) => w[0]).slice(0, 2).join('').toUpperCase()
}

interface ProfileProps {
  name: string
  credentials: string
  pronouns?: string
  role: string
  affiliation: string
  bio: React.ReactNode
  imageSrc?: string
  linkedin?: string
  scholar?: string
  publicationsHref?: string
  nameHref?: string
}

export default function Profile({
  name, credentials, pronouns, role, affiliation,
  bio, imageSrc, linkedin, scholar, publicationsHref, nameHref,
}: ProfileProps) {
  return (
    <div className="profile">
      <div className="profile-avatar">
        {imageSrc ? (
          <Image src={imageSrc} alt={name} width={140} height={140} style={{ objectFit: 'cover' }} />
        ) : (
          <span className="avatar-initials" aria-hidden="true">{initials(name)}</span>
        )}
      </div>
      <div className="profile-body">
        <h3>
          {nameHref ? (
            <Link href={nameHref}>{name}{credentials && `, ${credentials}`}</Link>
          ) : (
            <>{name}{credentials && `, ${credentials}`}</>
          )}
          {pronouns && <span style={{ fontFamily: 'var(--sans)', fontSize: '0.85rem', fontWeight: 400, color: 'var(--ink-soft)', marginLeft: '0.5rem' }}>{pronouns}</span>}
        </h3>
        <p className="profile-role">
          {role}{affiliation && <><br />{affiliation}</>}
        </p>
        {bio}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.5rem' }}>
          {linkedin && <SocialIcon type="linkedin" href={linkedin} />}
          {scholar && <SocialIcon type="scholar" href={scholar} />}
          {publicationsHref && (
            <Link href={publicationsHref} style={{ fontSize: '0.85rem' }}>View publications</Link>
          )}
        </div>
      </div>
    </div>
  )
}
