from fastapi_mail import FastMail, MessageSchema, ConnectionConfig
from schemas import ContactRequest
from core.config import settings
from core.logger import get_logger


logger = get_logger(__name__)


class ContactService:
    def __init__(self) -> None:
        conf = ConnectionConfig(
            MAIL_USERNAME=settings.MAIL_USERNAME,
            MAIL_PASSWORD=settings.MAIL_PASSWORD,
            MAIL_PORT=int(settings.MAIL_PORT),
            MAIL_SERVER='smtp.gmail.com',
            MAIL_STARTTLS=True,
            MAIL_SSL_TLS=False,
            MAIL_FROM=settings.MAIL_USERNAME,
            USE_CREDENTIALS=True,
        )

        self.fm = FastMail(conf)

    async def proceed_contact_form(self, request: ContactRequest) -> None:
        try:
            await self._send_owner_notification(request)
            await self._send_user_confirmation(request)

        except Exception as e:
            logger.exception(e)
            raise e

    async def _send_owner_notification(self, request: ContactRequest) -> None:
        template = f"""
        <html>
            <body
                style="
                    font-family: Arial, sans-serif;
                    line-height: 1.6;
                    color: #111827;
                "
            >
                <h2>New Contact Form Submission</h2>

                <p>
                    Someone submitted the contact form.
                </p>

                <hr>

                <p>
                    <strong>Name:</strong>
                    {request.name}
                </p>

                <p>
                    <strong>Email:</strong>
                    {request.email}
                </p>

                <p>
                    <strong>Phone:</strong>
                    {request.phone}
                </p>

                <p>
                    <strong>Message:</strong>
                </p>

                <p>
                    {request.comment}
                </p>
            </body>
        </html>
        """

        message = MessageSchema(
            subject='New Contact Message',
            recipients=[settings.MAIL_USERNAME],
            body=template,
            subtype='html'
        )

        await self.fm.send_message(message)

    async def _send_user_confirmation(self, request: ContactRequest) -> None:
        template = f"""
        <html>
            <body
                style="
                    font-family: Arial, sans-serif;
                    line-height: 1.6;
                    color: #111827;
                "
            >
                <h2>Thank You for Contacting Me</h2>

                <p>
                    Hello, {request.name}.
                </p>

                <p>
                    I have received your message and
                    will get back to you soon.
                </p>

                <hr>

                <p>
                    <strong>Your message:</strong>
                </p>

                <p>
                    {request.comment}
                </p>

                <br>

                <p>
                    Best regards,<br>
                    Paul
                </p>
            </body>
        </html>
        """

        message = MessageSchema(
            subject='Message Received',
            recipients=[request.email],
            body=template,
            subtype='html'
        )

        await self.fm.send_message(message)
