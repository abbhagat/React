export const PushComp = (props) => {

  return (
    <>
      <button onClick={() => window.alert('Push ' + props.value)}>Push</button>
      {props.value}
    </>
  )
}
