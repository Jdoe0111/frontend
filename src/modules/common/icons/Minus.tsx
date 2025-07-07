import React from "react"

import { IconProps } from "types/icon"

const Minus: React.FC<IconProps> = ({
  size = "16",
  color = "currentColor",
  ...attributes
}) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 14 14"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...attributes}
    >
        <path 
        stroke={ color } 
        fill={ color }
        d="M13.5457 6.65674V8.37103C13.5457 8.60912 13.4624 8.8115 13.2957 8.97817C13.1291 9.14484 12.9267 9.22817 12.6886 9.22817H1.83143C1.59334 9.22817 1.39096 9.14484 1.22429 8.97817C1.05762 8.8115 0.974289 8.60912 0.974289 8.37103V6.65674C0.974289 6.41865 1.05762 6.21627 1.22429 6.0496C1.39096 5.88293 1.59334 5.7996 1.83143 5.7996H12.6886C12.9267 5.7996 13.1291 5.88293 13.2957 6.0496C13.4624 6.21627 13.5457 6.41865 13.5457 6.65674Z"
        />
    </svg>
  )
}

export default Minus
