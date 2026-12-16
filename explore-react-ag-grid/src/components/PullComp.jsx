export const PullComp = (props) => {

  return (
    <>
      <button onClick={() => window.alert('Pull ' + props.value)}>Pull</button>
      {props.value}
    </>
  )
}
