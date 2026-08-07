import '../styles/glass.css'

function GlassPanel({
  as: Tag = 'div',
  size = 'md',
  tone = 'default',
  interactive = false,
  className = '',
  children,
  ...rest
}) {
  const classes = [
    'glass-panel',
    size !== 'md' && `glass-panel--${size}`,
    tone !== 'default' && `glass-panel--${tone}`,
    interactive && 'glass-panel--interactive',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <Tag className={classes} {...rest}>
      {children}
    </Tag>
  )
}

export default GlassPanel
