'use client'
import { IoHomeOutline } from "react-icons/io5";
import { BsCardChecklist } from "react-icons/bs";
import { IoCalendarNumberOutline } from "react-icons/io5";
import { PiStudent } from "react-icons/pi";
import { PiClipboardText } from "react-icons/pi";

const Sidebar = () => {
    return (
    <>
     <div style={{ 
            width: '230px', // Set the width of the sidebar
            backgroundColor: '#f7f7f7', // A slightly different background to distinguish it
            paddingRight: '15px',
            paddingTop:'12px',
            borderRight: '1px solid rgb(236, 231, 231)',
            height:'auto'
            
            
        }}>
            <ul style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-around', listStyleType: 'none', padding: 0, height:'35vh'}}>
                <li style={{ display: 'flex', alignItems: 'center'}}>
                    <IoHomeOutline color="grey" fontSize="23px" />
                    <button style={{ borderBottom: '1px solid gray', border: 'none', background: 'none', fontSize: '17px', color: 'grey', marginLeft:'20px' }} onClick={() => { }}>Home</button>
                </li>
                <li style={{ display: 'flex', alignItems: 'center' }}>
                    <PiClipboardText color="grey" fontSize="23px" />
                    <button style={{ borderBottom: '1px solid gray', border: 'none', background: 'none', fontSize: '17px', color: 'grey', marginLeft:'20px' }} onClick={() => { }}>Assignments</button>
                </li>
                <li style={{ display: 'flex', alignItems: 'center' }}>
                    <BsCardChecklist color="grey" fontSize="23px" />
                    <button style={{ borderBottom: '1px solid gray', border: 'none', background: 'none', fontSize: '17px', color: 'grey', marginLeft:'20px' }} onClick={() => { }}>Grades</button>
                </li>
                <li style={{ display: 'flex', alignItems: 'center' }}>
                    <IoCalendarNumberOutline color="grey" fontSize="23px" />
                    <button style={{ borderBottom: '1px solid gray', border: 'none', background: 'none', fontSize: '17px', color: 'grey', marginLeft:'20px' }} onClick={() => { }}>Calendar</button>
                </li>
                <li style={{ display: 'flex', alignItems: 'center' }}>
                    <PiStudent color="grey" fontSize="23px"/>
                    <button style={{ borderBottom: '1px solid gray', border: 'none', background: 'none', fontSize: '17px', color: 'grey', marginLeft:'20px' }} onClick={() => { }}>Students</button>
                </li>
            </ul>
        </div>

        </>
    )
}

export default Sidebar;

