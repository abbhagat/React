export const CustomCellRenderer = (props) => {

  const imagUrl = 'https://d1yk6z6emsz7qy.cloudfront.net/static/images/load';
  const imgStyle = {width: 40, top: 0, left: 0, position: 'absolute'}
  const style = {marginLeft: 20}
  return (
    <span style={style}>
      <img src={imagUrl} style={imgStyle} alt={imagUrl}/>
      {props.value}
    </span>
  )
}