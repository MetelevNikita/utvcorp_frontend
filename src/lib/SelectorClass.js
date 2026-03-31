import MySelectField from "../components/UI/MySelectField";
import { Col } from "react-bootstrap";


export class SelectorClass {

  constructor(type, placeholder, arr) {
    this.type = type
    this.placeholder = placeholder
    this.arr = arr
  }

  createFied (data, onChange) {

    return    <Col md={12} sm={12} xs={12} className='mt-3'>
                  <MySelectField
                    arr={this.arr}
                    value={data}
                    onChange={onChange}/>
              </Col>
  }

}