import './Perfiles.css'

interface PerfilesProps {
    userName: string;
    profession: string;
    completeModules: number;
    isActive: boolean;
}
const Perfiles = ( props: PerfilesProps) => {    
  return (
    <div className='card-profile'>
        <h2 className='name'>{props.userName}</h2>
        <p className='profession'>{props.profession}</p>
        <p>Modulos restantes: {10 - props.completeModules} modules completed</p>

        {props.isActive ? <span className='tag-state'>Active</span> : null}
    </div>
  )
}

export default Perfiles