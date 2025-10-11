import { AuthLayout } from "./auth/layout/AuthLayout"
import ChatLayout from "./chat/layout/ChatLayout"
import ChatPage from "./chat/pages/ChatPage"
import { Button } from "./components/ui/button"

function App() {

  return (
    <>
      {/* <AuthLayout /> */}
      <ChatLayout>
        <ChatPage />
      </ChatLayout>
    </>
  )
}

export default App
