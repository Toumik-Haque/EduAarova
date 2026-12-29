import logoImg from '../../assets/logo.png'
import logoDarkImg from '../../assets/logo-dark.png'
import logoIconImg from '../../assets/icon.png'

function Logo({ size = 36, variant = 'full', theme = 'default', className = '' }) {
  const height = size
  // Exact EduAarova aspect ratio: 807 / 160 ≈ 5.044
  const fullWidth = Math.round(height * 5.044)

  if (variant === 'icon') {
    return (
      <div
        className={`d-inline-flex align-items-center justify-content-center ${className}`}
        style={{
          width: `${height}px`,
          height: `${height}px`,
          flexShrink: 0
        }}
      >
        <img
          src={logoIconImg}
          alt="EduAarova Icon"
          style={{
            height: `${height}px`,
            width: `${height}px`,
            objectFit: 'contain',
            display: 'block'
          }}
        />
      </div>
    )
  }

  const activeLogo = theme === 'dark' ? logoDarkImg : logoImg

  return (
    <div className={`d-inline-flex align-items-center ${className}`} style={{ flexShrink: 0 }}>
      <img
        src={activeLogo}
        alt="EduAarova"
        style={{
          height: `${height}px`,
          width: 'auto',
          maxWidth: `${fullWidth}px`,
          objectFit: 'contain',
          display: 'block'
        }}
      />
    </div>
  )
}

export default Logo
