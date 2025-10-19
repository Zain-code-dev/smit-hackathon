import weasyprint
import os

def html_to_pdf():
    try:
        # HTML file path
        html_file = r"c:\Users\user\Desktop\zain\Sample_Blood_Test_Report.html"
        pdf_file = r"c:\Users\user\Desktop\zain\Sample_Blood_Test_Report.pdf"
        
        # Read HTML content
        with open(html_file, 'r', encoding='utf-8') as f:
            html_content = f.read()
        
        # Convert to PDF
        html_doc = weasyprint.HTML(string=html_content)
        html_doc.write_pdf(pdf_file)
        
        print(f"✅ PDF successfully created: {pdf_file}")
        return True
        
    except ImportError:
        print("❌ WeasyPrint not installed. Installing...")
        os.system("pip install weasyprint")
        print("✅ WeasyPrint installed. Please run the script again.")
        return False
        
    except Exception as e:
        print(f"❌ Error: {e}")
        return False

if __name__ == "__main__":
    html_to_pdf()