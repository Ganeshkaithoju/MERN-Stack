const http = require('http');

const PORT = 3000;
const user = 'Default: Kaithoju Ganesh';
http.createServer((req, res) => {
    const {method,url} = req

    if(url === '/' || url === '/home'){
        res.write(`<!DOCTYPE html>
            <html lang="en">
            <head>
                <meta charset="UTF-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                <meta name="description" content="Laundry wala is a website which helps in book multiple services related to the laundry. Where we are also offering the long term contracts and door step delivery.">
                <title>Laundry Wala Services</title>
                <style>
                    *{
                        padding: 0;
                        margin: 0;
                        box-sizing: border-box;
                        font-family: Arial, Helvetica, sans-serif;
                    }

                    body {
                        min-height: 100vh;
                        background-color: #f8fafc;
                        color: #1f2937;
                    }

                    .header {
                        width: 100%;
                        background-color: #ffffff;
                        border-bottom: 1px solid #e5e7eb;
                    }

                    .container {
                        width: min(1100px, calc(100% - 40px));
                        margin: 0 auto;
                    }

                    .navbar {
                        display: flex;
                        align-items: center;
                        justify-content: space-between;
                        gap: 1rem;
                        min-height: 82px;
                    }

                    .logo {
                        display: flex;
                        align-items: center;
                        flex-shrink: 0;
                    }

                    .logo img {
                        width: 56px;
                        height: 56px;
                        object-fit: cover;
                        border-radius: 12px;
                    }

                    .navlinks {
                        display: flex;
                        align-items: center;
                        gap: 2rem;
                        list-style: none;
                    }

                    .navlinks a {
                        color: #374151;
                        text-decoration: none;
                        font-weight: 600;
                    }

                    .navlinks a:hover {
                        color: #2563eb;
                    }

                    .user {
                        padding: 0.7rem 1rem;
                        border-radius: 999px;
                        background-color: #dbeafe;
                        color: #1d4ed8;
                        font-weight: 700;
                        white-space: nowrap;
                    }

                    #home {
                        padding: 64px 20px;
                    }

                    .hero {
                        width: min(1100px, 100%);
                        min-height: 520px;
                        margin: 0 auto;
                        display: grid;
                        grid-template-columns: minmax(0, 1fr) minmax(320px, 0.9fr);
                        align-items: center;
                        gap: 64px;
                    }

                    .leftDev {
                        display: flex;
                        flex-direction: column;
                        align-items: flex-start;
                    }

                    #hero-title {
                        max-width: 620px;
                        margin-bottom: 20px;
                        font-size: clamp(2.5rem, 5vw, 4.5rem);
                        line-height: 1.08;
                        letter-spacing: -0.03em;
                    }

                    #hero-title span {
                        display: block;
                        color: #2563eb;
                    }

                    .leftDev p {
                        max-width: 570px;
                        margin-bottom: 28px;
                        color: #4b5563;
                        font-size: 1.1rem;
                        line-height: 1.7;
                    }

                    #bookBtn {
                        border: 0;
                        border-radius: 10px;
                        padding: 15px 22px;
                        background-color: #2563eb;
                        color: #ffffff;
                        font-size: 1rem;
                        font-weight: 700;
                        cursor: pointer;
                    }

                    #bookBtn:hover {
                        background-color: #1d4ed8;
                    }

                    .rightDev {
                        display: flex;
                        justify-content: center;
                    }

                    .rightDev img {
                        width: 100%;
                        max-width: 430px;
                        height: 460px;
                        object-fit: cover;
                        border-radius: 24px;
                        box-shadow: 0 18px 40px rgba(15, 23, 42, 0.12);
                    }

                    @media (max-width: 800px) {
                        .navbar {
                            flex-wrap: wrap;
                            justify-content: center;
                            padding: 16px 0;
                        }

                        .navlinks {
                            order: 3;
                            width: 100%;
                            justify-content: center;
                            flex-wrap: wrap;
                            gap: 1rem;
                        }

                        #home {
                            padding: 40px 20px;
                        }

                        .hero {
                            grid-template-columns: 1fr;
                            gap: 36px;
                            text-align: center;
                        }

                        .leftDev {
                            align-items: center;
                        }

                        .rightDev img {
                            max-width: 520px;
                            height: 380px;
                        }
                    }
                </style>
            </head>
            <body>
                <header class="header">
                    <div class="container">
                        
                        <nav class="navbar">
            
                            <div class="logo">
                                <img src="https://placehold.co/112x112/e0ecff/2563eb/png?text=Laundry" alt="Laundry Wala logo">
                            </div>
            
                            <ul class="navlinks">
                                <li><a href="/home">Home</a></li>
                                <li><a href="/about">About</a></li>
                                <li><a href="/contact">Contact</a></li>
                            </ul>
            
                            <div class="user">
                                <p><a style="text-decoration: none; cursor:pointer; color: #2563eb;" href="/user">Username</a></p>
                            </div>
            
                        </nav>
            
                    </div>
                </header>
                <main id="home">
                    <div class="hero">
                        <div class="leftDev">
                            <h1 id="hero-title">
                                Revitalize Your Clothes with Expert
                                <span>Laundry Services!</span>
                            </h1>
                            <p>
                                From premium dry cleaning to swift wash and fold, we deliver care and convenience. Schedule a pickup and rediscover the freshness of your clothes today!
                            </p>
                            <button type="button" id="bookBtn">Book a service today!</button>
                        </div>
                        <div class="rightDev">
                            <img src="https://th.bing.com/th?id=OIF.G%2fAq2lgD%2ba30nh0cPJI%2bUA&w=182&h=273&c=7&r=0&o=7&pid=1.7&rm=3" alt="Commercial laundry machines and washing services">
                        </div>
                    </div>
                </main>
            </body>
            </html>`);
        return res.end();
    }else if(req.url==='/about'){
        res.write('<h1>About Page</h1>');
        res.write(`<a href='/'> Back to Home</a>`)
        
        return res.end();
    }else if(url==='/contact'){
        res.write('<h1>Contact Page</h1>');
        res.write(`<a href='/'>Back to Home</a>`);
        
        return res.end();
    }else if(url==='/user'){
        res.write('<h1>User Dashboard</h1>');
        res.write(`<a href='/'>Back to Home</a>`)
        return res.end();
    }
    res.write(`<a href='/'>Back to Home</a>`);
    res.write('<h1 style="display:flex;justify-content:center;align-items:center; height:90vh;">404 Page Not Foun !!!</h1>');
    return res.end();
}).listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
})

