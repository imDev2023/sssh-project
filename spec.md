A web app named: ssshhh
What it does: Allows people to chat on the web
What is its differentiation:
Main idea of this app is to allow people talk safely without thinking about chat history.
As once they leave the app, chats are gone.
How it works:
I
A user will get a unique id (6 digit alphanumeric), we can create
some kind of URL like website/userid
He can share the url with anyone.

At a given moment of time 2 people can chat, we can assign different color to different
people. If more than 2 people open same link, show other person message that only 2 people
can talk at a given moment of time.
Once first message is sent, session starts.
I
Past chat keep deleting, we will only show last 1 min chat.
If no one sends message within 5 mins, link will expire, all chats will be cleared and we
will show user message that link expired, all chat cleared, generate new id.
We will show these rules explicitly to users.

Backend will be supabase, and if real time chat is possible in free plan then we will do
otherwise we will poll for new messages.
We will create a landing page in plain html css to promote this, and in hero section a button
to generate id and start chatting