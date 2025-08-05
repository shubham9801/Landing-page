import React, { useState } from 'react'
import "./ContectF.css"
import Button from '../Button/Button'
import { MdMessage } from "react-icons/md";
import { IoCallSharp } from "react-icons/io5";
import { IoMdMail } from "react-icons/io";


const ContectForm = () => {
    const [name, setName] = useState("Anshu")
    const [email, setEmail] = useState("anshu@gmail.com")
    const [text, setText] = useState("i am anshu")
    const onSubmit = (event) => {
        event.preventDefault();
        setName(event.target[0].value);
        setEmail(event.target[1].value);
        setText(event.target[2].value);
    }
    return (
        <section className='containe'>
            <div className="contact_form">
                <div className="top_btn">
                    <Button text="VIA SUPPORT CHAT" icon={<MdMessage fontSize="24px" />} />
                    <Button text="VIA CALL" icon={<IoCallSharp fontSize="24px" />} />
                </div>
                <div className='top_btn2'>
                    <Button
                        isOutline={true}
                        text="VIA EMAIL FORM"
                        icon={<IoMdMail fontSize="24px" />}
                    />
                </div>
                <form onSubmit={onSubmit} action="">
                    <div className="form_controller">
                        <label htmlFor="name">Name</label>
                        <input type="text" name='name' />
                    </div>
                    <div className="form_controller">
                        <label htmlFor="email">Email</label>
                        <input type="email" name='email' />
                    </div>
                    <div className="form_controller">
                        <label htmlFor="text">Text</label>
                        <textarea name='text' rows={8} />
                    </div>
                    <div
                        style={{ display: "flex", justifyContent: "end" }}
                    >
                        <Button text="SUBMIT" />
                    </div>
                    <div> {name + " " + email + " " + text + " "}</div>
                </form>
            </div>
            <div className="contact_image">
                <img src="/images/contact.svg" alt="" />
            </div>
        </section>
    )
}

export default ContectForm
