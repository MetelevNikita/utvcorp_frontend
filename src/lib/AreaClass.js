import MyTextArea from "../components/UI/MyTextArea";
import { Col } from "react-bootstrap";


export class AreaClass {

  constructor(type, placeholder) {
    this.type = type
    this.placeholder = placeholder
  }

  createFied (data, setData) {
    return    <Col md={12} sm={12} xs={12} className='mt-3'>
                  <MyTextArea
                    placeholder={this.placeholder}
                    value={data}
                    onChange={setData}
                  />
              </Col>
  }

}