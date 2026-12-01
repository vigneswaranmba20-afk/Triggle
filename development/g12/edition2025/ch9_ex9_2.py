"""Evaluate integrals from finite sums without using antiderivatives as the method."""
from functools import partial

from content import block as b, textbook_item, textbook_source

SOURCE = textbook_source('g12-ch9-ex9-2-2025.json')


def records():
    q=partial(textbook_item,SOURCE)
    return [
        q('1-i',[b('Use right endpoints and width one over n.',
                   'வலது முனைகளையும் n-இல் ஒரு பங்கு என்ற அகலத்தையும் பயன்படுத்துக.',
                   r'x_i=\dfrac in,\quad\Delta x=\dfrac1n',
                   r'S_n=4+\dfrac5{n^2}\sum_{i=1}^{n}i',
                   r'S_n=4+\dfrac{5(n+1)}{2n}')],
          [b(r'The constant four is counted n times and multiplied by the width, giving four. For the linear term use «\sum_{i=1}^{n}i=n(n+1)/2». The ratio of n plus one to n approaches one.',
             r'4 என்ற மாறிலி n முறை சேர்க்கப்பட்டு அகலத்தால் பெருக்கப்படுவதால் 4 கிடைக்கிறது. நேரியல் உறுப்பிற்கு «\sum_{i=1}^{n}i=n(n+1)/2» பயன்படுத்துக. n கூட்டல் 1-க்கும் n-க்கும் உள்ள விகிதம் 1-ஐ அணுகுகிறது.')],
          b('The integral equals the limit of the sums.', 'தொகையீடு கூட்டல்களின் எல்லைக்குச் சமம்.',
            r'\lim_{n\to\infty}S_n=4+\dfrac52=\dfrac{13}{2}')),
        q('1-ii',[b('Start the right endpoints at one plus the step.',
                    '1-உடன் படி அளவைக் கூட்டி முதல் வலது முனையைக் காண்க.',
                    r'x_i=1+\dfrac in,\quad\Delta x=\dfrac1n',
                    r'4x_i^2-1=3+\dfrac{8i}{n}+\dfrac{4i^2}{n^2}',
                    r'\begin{aligned}S_n={}&3+\dfrac8{n^2}\sum_{i=1}^n i\\&+\dfrac4{n^3}\sum_{i=1}^n i^2\end{aligned}')],
          [b('The first sum is n times n plus one divided by two. The sum of squares is n times n plus one times twice n plus one divided by six. After substituting them, divide the factors by n before taking limits.',
             'முதல் கூட்டல் n, n கூட்டல் 1 ஆகியவற்றின் பெருக்கலில் அரை. வர்க்கங்களின் கூட்டல் n, n கூட்டல் 1, 2n கூட்டல் 1 ஆகியவற்றின் பெருக்கலில் ஆறில் ஒரு பங்கு. இவற்றைப் பிரதியிட்டு, எல்லை எடுப்பதற்கு முன் காரணிகளை n-ஆல் வகுக்கவும்.',
             r'\dfrac8{n^2}\sum_{i=1}^ni\longrightarrow4',
             r'\dfrac4{n^3}\sum_{i=1}^ni^2\longrightarrow\dfrac43')],
          b('The integral equals the limit of the sums.', 'தொகையீடு கூட்டல்களின் எல்லைக்குச் சமம்.',
            r'\lim_{n\to\infty}S_n=3+4+\dfrac43=\dfrac{25}3')),
    ]
