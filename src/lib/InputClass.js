import MyInput from "../components/UI/MyInput";
import { Col } from "react-bootstrap";


export class InputClass {

  constructor(type, placeholder) {
    this.type = type
    this.placeholder = placeholder
  }

  createFied (data, setData) {
    return    <Col md={12} sm={12} xs={12} className='mt-3'>
                    <MyInput
                      type={this.type}
                      value={data}
                      onChange={setData}
                      placeholder={this.placeholder}>
                    </MyInput>
              </Col>
  }

}