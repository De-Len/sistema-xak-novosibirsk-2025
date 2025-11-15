import "./ChatPage.css"
import {Sidebar} from "primereact/sidebar";
import {Button} from "primereact/button";

function ChatPage() {
    return (
        <>
            <Sidebar className="sidebar" visible={true} onHide={() => {
            }}>
            </Sidebar>
        </>
    )
}

export default ChatPage;