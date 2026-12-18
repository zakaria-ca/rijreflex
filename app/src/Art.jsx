export function Logo() {
  return (
    <a className="logo" href="#home" aria-label="Rijreflex home">
      <img src="/rijreflex.svg" alt="Rijreflex" width="144" height="36" />
    </a>
  )
}

export function DrivingPhoto() {
  return (
    <img
      className="drivingPhoto"
      src="/rijles.webp"
      alt="Een leerling achter het stuur met haar rijinstructeur naast haar"
      width="1280"
      height="854"
      fetchPriority="high"
    />
  )
}
