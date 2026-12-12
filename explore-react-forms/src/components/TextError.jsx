export const TextError = (props) => {
  console.log("TextError Props", props);
  return (
    <>
      <div className={'error'}>
        {props.children}
      </div>
    </>
  )
}