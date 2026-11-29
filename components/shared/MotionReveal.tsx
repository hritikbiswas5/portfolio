'use client'
import {useSyncExternalStore} from "react"
import {motion,useReducedMotion} from "framer-motion"

const subscribe=()=>()=>{}

type Props={children:React.ReactNode}

export default function MotionReveal({children}:Props){
 const reduce=useReducedMotion()
 const mounted=useSyncExternalStore(subscribe,()=>true,()=>false)
 if(!mounted||reduce) return <>{children}</>
 return(
  <motion.div initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:0.25}} transition={{duration:0.4,ease:"easeOut"}}>
   {children}
  </motion.div>
 )
}
