// To send an email notification 2 days before December 25, 2025 at 11:50 pm automatically using Node.js, you can use the node-schedule package to schedule a task and the nodemailer package to send the email.
export const scheduleEmailJob = async (data: {
    email: string;
    password: string;
    to: string;
    subject: string;
    message: string;
} = {
        // Email details
        email: 'your_email@gmail.com',
        password: 'your_password',
        to: 'recipient_email@example.com',
        subject: 'Christmas Reminder',
        message: 'Hello, Christmas is just 2 days away!'
    }) => {
    // Here's an example code snippet:
    const schedule = await import('node-schedule');
    const nodemailer = await import('nodemailer');

    // Create a transporter
    const transporter = nodemailer.createTransport({
        host: 'smtp.gmail.com',
        port: 587,
        secure: false,
        auth: {
            user: data.email,
            pass: data.password
        }
    });

    // Schedule the email to be sent 2 days before December 25, 2025 at 11:50 pm
    const date = new Date('2025-12-17T07:23:00.000Z');  // if your time is 7h put the time to 6h
    const job = schedule.scheduleJob('EmailJob', date, () => {
        const mailOptions = {
            from: data.email,
            to: data.to,
            subject: data.subject,
            text: data.message
        };
          
        console.log('Sent!', data.message);
        
        // transporter.sendMail(mailOptions, (error, info) => {
        //     if (error) {
        //         console.error(`Error sending email: ${error}`);
        //     } else {
        //         console.log(`Email sent: ${info.response}`);
        //     }
        // });
    });

    // console.log(Email scheduled for December 23, 2025 at 11:50 pm);
    // Make sure to replace your_email@gmail.com, your_password, and recipient_email@example.com with your actual email credentials and recipient email.

    // This code schedules a job to run 2 days before December 25, 2025 at 11:50 pm using node-schedule. When the job runs, it sends an email notification using nodemailer.

    // Note: Make sure your Node.js application is running continuously for the scheduled job to execute. If your application is not running, the job will not be executed.

    // Also, ensure you have the necessary dependencies installed:
    // npm install node-schedule nodemailer

    // If you're using Gmail, you may need to allow less secure apps to access your account or generate an app password to use with nodemailer.

    // Please note that email sending limits and pricing may apply depending on your email provider.
}


export const scheduleEmailRecurrenceJob = async (
    data: {
        email: string;
        password: string;
        to: string;
        subject: string;
        message: string;
    } = {
            // Email details
            // Email details
            email: 'your_email@gmail.com',
            password: 'your_password',
            to: 'recipient_email@example.com',
            subject: 'Weekly Update',
            message: 'Hello, this is your weekly update!'
        }) => {
    // To send an email once every Friday, starting from Friday, 26th December 2025, you can use the node-schedule package to schedule a recurring job and the nodemailer package to send the email.
    // Here's an example code snippet:
    const schedule = await import('node-schedule');
    const nodemailer = await import('nodemailer');

    // Create a transporter
    const transporter = nodemailer.createTransport({
        host: 'smtp.gmail.com',
        port: 587,
        secure: false,
        auth: {
            user: data.email,
            pass: data.password
        }
    });

    // Schedule the email to be sent every Friday at 11:50 pm
    const rule = new schedule.RecurrenceRule();
    rule.dayOfWeek = 3; // 0 = Sunday, 1 = Monday, ..., 5 = Friday, 6 = Saturday
    rule.hour = 8;
    rule.minute = [6,7,8];
    rule.tz='Africa/Lagos'; 
    // rule.date = 17;
    // rule.month = 12;
    // rule.year = 2025;

    const job = schedule.scheduleJob('EmailRecurrenceJob', rule, () => {

        const mailOptions = {
            from: data.email,
            to: data.to,
            subject: data.subject,
            text: data.message
        };

        console.log('Sent!', data.message);
        // transporter.sendMail(mailOptions, (error, info) => {
        //     if (error) {
        //         console.error(`Error sending email: ${error}`);
        //     } else {
        //         console.log(`Email sent: ${info.response}`);
        //     }
        // });
    }
        // {
        //     start: new Date('2025-12-26T00:00:00.000Z') // Start from Friday, 26th December 2025
        // }
    );


    // console.log(Email scheduled for every Friday at 11:50 pm);
    // Make sure to replace your_email@gmail.com, your_password, and recipient_email@example.com with your actual email credentials and recipient email.

    // This code schedules a recurring job to run every Friday at 11:50 pm using node-schedule. When the job runs, it sends an email notification using nodemailer.

    // Note: Make sure your Node.js application is running continuously for the scheduled job to execute. If your application is not running, the job will not be executed.

    // Also, ensure you have the necessary dependencies installed:
    // npm install node-schedule nodemailer

    // If you're using Gmail, you may need to allow less secure apps to access your account or generate an app password to use with nodemailer.

    // Please note that email sending limits and pricing may apply depending on your email provider.
}