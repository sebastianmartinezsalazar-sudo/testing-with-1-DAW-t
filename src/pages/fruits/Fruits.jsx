function Fruits() {

  const fruitsName = ["Melocoton", "fresa", "mango"]
  return (
    <div>
      <h1>Listado de frutas</h1>
      {fruitsName.map((item, index) => {
        return <p key={index}>{item}</p>
      }
      )
      }
    </div>
  )
}
export default Fruits