/* Computer aptitude bank (same formats as bank-gk.js). */
(function (G) {
const T = (q, e, rows) => ({ q, e, rows: rows.split(';').map(s => s.trim()).filter(Boolean).map(s => s.split('=')) });
const tables = [
  T('What is the full form of {k}?', '{k} = {v}.',
    'CPU=Central Processing Unit; ALU=Arithmetic Logic Unit; RAM=Random Access Memory; ROM=Read Only Memory; URL=Uniform Resource Locator; HTTP=HyperText Transfer Protocol; HTML=HyperText Markup Language; LAN=Local Area Network; WAN=Wide Area Network; USB=Universal Serial Bus; BIOS=Basic Input Output System; DNS=Domain Name System; IP=Internet Protocol; FTP=File Transfer Protocol; SMTP=Simple Mail Transfer Protocol; PDF=Portable Document Format; GUI=Graphical User Interface; SSD=Solid State Drive; UPS=Uninterruptible Power Supply; VPN=Virtual Private Network; OCR=Optical Character Recognition; MICR=Magnetic Ink Character Recognition; ASCII=American Standard Code for Information Interchange; SQL=Structured Query Language; DBMS=Database Management System; HDMI=High-Definition Multimedia Interface; CAPTCHA=Completely Automated Public Turing test to tell Computers and Humans Apart; IoT=Internet of Things; POP=Post Office Protocol; MAC address=Media Access Control address; OTP=One Time Password; EPROM=Erasable Programmable Read Only Memory'),
  T('In Windows and most office programs, the shortcut {k} is used to:', '{k} is used to {v}.',
    'Ctrl+C=copy the selection; Ctrl+V=paste; Ctrl+X=cut the selection; Ctrl+Z=undo the last action; Ctrl+Y=redo; Ctrl+S=save the file; Ctrl+P=print; Ctrl+F=find text; Ctrl+A=select everything; Ctrl+N=create a new file; Ctrl+O=open a file; Ctrl+B=make text bold; Ctrl+U=underline text; Ctrl+K=insert a hyperlink (in Word); Alt+F4=close the active window; Alt+Tab=switch between open windows; Win+L=lock the computer; Win+D=show the desktop; F5=refresh the page; Shift+Delete=delete a file permanently; F2=rename the selected file; Ctrl+Shift+Esc=open Task Manager; Win+E=open File Explorer'),
  T('In MS Excel, the function {k} is used to:', '{k} is used to {v}.',
    'SUM=add numbers; AVERAGE=find the arithmetic mean; COUNT=count cells containing numbers; COUNTA=count non-empty cells; MAX=find the largest value; MIN=find the smallest value; IF=return a value based on a condition; VLOOKUP=search a value down the first column of a range; CONCATENATE=join text strings; TRIM=remove extra spaces from text; COUNTIF=count cells meeting a condition; SUMIF=add cells meeting a condition; ROUND=round a number to given digits; TODAY=return the current date; LEN=count the characters in a text'),
  T('A file with the extension {k} is generally:', '{k} is {v}.',
    '.docx=a Word document; .xlsx=an Excel workbook; .pptx=a PowerPoint presentation; .exe=a Windows executable program; .zip=a compressed archive; .jpg=a compressed image; .mp3=an audio file; .mp4=a video container file; .txt=a plain text file; .csv=a comma-separated data file; .html=a web page'),
  T('{k} is best described as:', '{k}: {v}.',
    'phishing=tricking users into revealing data through fake messages or sites; a firewall=a system that filters network traffic by rules; ransomware=malware that locks or encrypts data and demands payment; a Trojan horse=malware disguised as legitimate software; a worm=malware that spreads itself across networks without a host file; spyware=software that secretly gathers user information; encryption=converting data into an unreadable coded form; a cookie=a small data file a website stores in the browser; cache memory=very fast memory close to the processor; a compiler=a translator that converts the whole source program at once; an interpreter=a translator that executes a program line by line; an operating system=system software that manages hardware and resources; cloud computing=delivery of computing services over the internet; a router=a device that forwards packets between networks; a modem=a device that modulates and demodulates signals; a primary key=a field that uniquely identifies each record; booting=the process of starting a computer; defragmentation=rearranging scattered file pieces on a disk')
];
const mcq = `
1 byte equals:|8 bits|4 bits|16 bits|1024 bits|A nibble is 4 bits.
1 KB (binary) equals:|1024 bytes|100 bytes|8192 bytes|512 bytes|2 to the power 10.
Which is volatile memory?|RAM|ROM|Hard disk|Flash drive|RAM loses data without power.
Which of these is an input device?|Scanner|Monitor|Printer|Speaker|A scanner feeds data in.
Which of these is an output device?|Plotter|Keyboard|Mouse|Joystick|A plotter draws large graphics.
The brain of the computer is the:|CPU|Monitor|Hard disk|Power supply|It executes instructions.
Binary of decimal 13 is:|1101|1011|1110|1001|8+4+1 = 13.
Decimal value of binary 10110 is:|22|18|26|20|16+4+2 = 22.
The hexadecimal digit F equals decimal:|15|16|14|10|Hex digits run 0-9, A-F.
Which is the fastest memory?|CPU registers|Cache|RAM|Hard disk|Registers are inside the CPU.
IPv4 addresses are how many bits long?|32|64|128|16|IPv6 uses 128 bits.
Which is system software?|Operating system|Word processor|Media player|Web game|It runs the machine for applications.
Which is an open-source operating system?|Linux|Windows|macOS|iOS|Linux kernel source is freely available.
The first page of a website is called the:|Home page|Master page|Index card|Front sheet|It is the entry page.
Which protocol secures web browsing?|HTTPS|HTTP|FTP|Telnet|HTTPS encrypts with TLS.
In email, BCC is used to:|Send a copy without other recipients seeing the address|Attach large files|Mark as spam|Schedule a message|Blind carbon copy.
Which generation of computers used transistors?|Second|First|Third|Fourth|First used vacuum tubes; third used ICs.
The father of the computer is widely considered to be:|Charles Babbage|Alan Kay|Tim Berners-Lee|Bill Gates|He designed the Analytical Engine.
The World Wide Web was invented by:|Tim Berners-Lee|Vint Cerf|Charles Babbage|Larry Page|Proposed at CERN in 1989.
`;
G.COMP = { tables, mcq };
})(globalThis);
