import { Component } from "react";

class Immagine extends Component {
  render() {
    return (
      <>
        <img src={this.props.src} alt={this.props.label} />
      </>
    );
  }
}
export default Immagine;
