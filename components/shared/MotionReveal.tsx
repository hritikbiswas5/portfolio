'use client'
import {motion,useReducedMotion} from "framer-motion"

type Props={children:React.ReactNode}

export default function MotionReveal({children}:Props){
 const reduce=useReducedMotion()
 if(reduce) return <>{children}</>
 return(
  <motion.div initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:0.4}}>
   {children}
  </motion.div>
 )
}