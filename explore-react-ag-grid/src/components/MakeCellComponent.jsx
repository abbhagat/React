export const MakeCellComponent = p => {
  return (
    <>
      <button onClick={() => window.alert("Action !")}>+</button>
      {p.value}
    </>
  )
}