export default function LegalNoticePage() {
    return (
        <div className="container mx-auto max-w-4xl py-12 px-4 animate-in fade-in duration-500">
            <h1 className="font-headline text-4xl font-bold mb-8">Legal Notice</h1>
            <div className="prose prose-lg max-w-none text-muted-foreground">
                <h2 className="font-headline text-2xl font-bold mt-8 mb-4">Information according to § 5 TMG</h2>
                <p>Florarte Inc.</p>
                <p>123 Floral Avenue</p>
                <p>Flower City, FL 12345</p>
                <p>United States</p>

                <h2 className="font-headline text-2xl font-bold mt-8 mb-4">Contact</h2>
                <p>Phone: +1 (555) 123-4567</p>
                <p>Email: contact@florarte.com</p>

                <h2 className="font-headline text-2xl font-bold mt-8 mb-4">Disclaimer</h2>
                <p>The contents of our pages have been created with the utmost care. However, we cannot guarantee the contents' accuracy, completeness or topicality. According to statutory provisions, we are furthermore responsible for our own content on these web pages. In this context, please note that we are accordingly not obliged to monitor merely the transmitted or saved information of third parties, or investigate circumstances pointing to illegal activity. Our obligations to remove or block the use of information under generally applicable laws remain unaffected by this as per §§ 8 to 10 of the Telemedia Act (TMG).</p>
            </div>
        </div>
    );
}
