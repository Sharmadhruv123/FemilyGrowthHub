import sys
from bs4 import BeautifulSoup

def extract_text(file_path, out_path):
    with open(file_path, 'r', encoding='utf-8') as f:
        html_content = f.read()
    
    soup = BeautifulSoup(html_content, 'html.parser')
    
    # Kill all script and style elements
    for script in soup(["script", "style", "meta", "link", "noscript"]):
        script.extract()
        
    text = soup.get_text(separator='\n')
    
    # Break into lines and remove leading and trailing space on each
    lines = (line.strip() for line in text.splitlines())
    # Break multi-headlines into a line each
    chunks = (phrase.strip() for line in lines for phrase in line.split("  "))
    # Drop blank lines
    text = '\n'.join(chunk for chunk in chunks if chunk)
    
    with open(out_path, 'w', encoding='utf-8') as f:
        f.write(text)

if __name__ == '__main__':
    extract_text(r'C:\Users\Dhruv Sharma\.gemini\antigravity-ide\brain\4a034a63-cd5a-4c50-ac0f-d5d043ad0bf9\.system_generated\steps\64\content.md', 'output.txt')
