import React from 'react'
import { useFormik } from "formik";
import * as Yup from 'yup';
import './Form.css'

const Form = () => {
    const SignupSchema = Yup.object().shape({
        FirstName: Yup.string()
            .min(3, "Too Short")
            .max(15, "Too Long")
            .required("please enter your firstname"),

        LastName: Yup.string()
            .min(3, "Too Short")
            .max(15, "Too Long")
            .required("please enter your lasttname"),
    });
    const formik = useFormik({
        initialValues: {
            FirstName: "",
            LastName: "",
            UserName: "",
            City: "",
            State: "",
            Zip: "",
            checkbox: false
        },


        onSubmit: (values) => {
            console.log(values);
        },
        validationSchema: SignupSchema
    })
    return (
        <div>
            {(JSON.stringify(formik))}
            <form className='Form' onSubmit={formik.handleSubmit}>
                <div>
                    <label htmlFor="Firstname">First name</label>
                    <input type="text" name='FirstName' onChange={formik.handleChange} onBlur={formik.handleBlur} />
                    {/* error */}
                    {(formik.touched.FirstName && formik.errors.FirstName) && (
                        <p className='errors'>{formik.errors.FirstName}</p>
                    )}
                    {/* success */}
                    {formik.values.FirstName && !formik.errors.FirstName && (
                        <p className='success'>Looks Good</p>
                    )}
                </div>
                <div>
                    <label htmlFor="LastName">Last name</label>
                    <input type="text" name='LastName' onChange={formik.handleChange} onBlur={formik.handleBlur} />
                    {/* error */}
                    {(formik.touched.LastName && formik.errors.LastName) && (
                        <p className='errors'>{formik.errors.LastName}</p>
                    )}
                    {/* success */}
                    {formik.values.LastName && !formik.errors.LastName && (
                        <p className='success'>Looks Good</p>
                    )}
                </div>
                <div>
                    <label htmlFor="Firstname">User name</label>
                    <input type="text" name='UserName' onChange={formik.handleChange} onBlur={formik.handleBlur} />
                </div>
                <div>
                    <label htmlFor="city">City</label>
                    <input type="text" name='City' onChange={formik.handleChange} onBlur={formik.handleBlur} />
                </div>
                <div>
                    <label htmlFor="state">State</label>
                    <input type="text" name='State' onChange={formik.handleChange} onBlur={formik.handleBlur} />
                </div>
                <div>
                    <label htmlFor="zip">Zip</label>
                    <input type="text" name='Zip' onChange={formik.handleChange} onBlur={formik.handleBlur} />
                </div>
                <br />
                    <input type="checkbox" name='checkbox' onChange={formik.handleChange} onBlur={formik.handleBlur} />
                    <label htmlFor="checkbox">Agree to terms and conditions</label>
                <div>
                    <button type='submit'>submit</button>
                </div>
            </form>
        </div>
    )
}

export default Form