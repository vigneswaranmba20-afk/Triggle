"""Render the six original Q44 solution graphs at labelled scales from the official givens."""
from pathlib import Path
import numpy as np
import matplotlib as mpl
mpl.use('Agg')
import matplotlib.pyplot as plt
mpl.rcParams.update({'font.size':13,'svg.fonttype':'none','svg.hashsalt':'g10-dge-graph'})
out = Path(__file__).resolve().parents[4] / 'site/exam-papers/figures'

def plot(id,xlim,ylim,xs,ys,formula,points,ticks,*,second=None,axes=('x','y'),guides=False):
    fig,ax=plt.subplots(figsize=(4.6,3.6),layout='constrained')
    ax.set(xlim=xlim,ylim=ylim,xlabel=axes[0],ylabel=axes[1])
    ax.set_xticks(ticks[0]); ax.set_yticks(ticks[1])
    ax.grid(color='#ccd5df',linewidth=.7)
    ax.axhline(0,color='#465563',linewidth=1)
    ax.axvline(0,color='#465563',linewidth=1)
    ax.plot(xs,ys,color='#154e85',linewidth=2.3,label=formula)
    if second is not None: ax.plot(xs,xs+1,'--',color='#823f1c',label='y = x + 1')
    for x,y,offset in points:
        ax.scatter([x],[y],color='#7f3317',zorder=4)
        if guides:
            ax.plot([0,x,x],[y,y,0],':',color='#803914')
        ax.annotate(f'({x:g}, {y:g})',(x,y),xytext=offset,textcoords='offset points',fontsize=10,
             bbox=dict(facecolor='white',edgecolor='none',alpha=.86,pad=1))
    ax.legend(loc='best',fontsize=9,framealpha=1)
    target = out / (id + '.svg')
    fig.savefig(target, metadata={'Date': None})
    plt.close(fig)
    target.write_text('\n'.join(line.rstrip() for line in target.read_text().splitlines()) + '\n')

x=np.linspace(-2.1,4,301)
plot('2024-q44a',(-2.1,4),(-8,12),x,2*x*x-3*x-5,'y = 2x² − 3x − 5',[(-1,0,(-30,8)),(3,4,(-4,10))],(range(-2,5),range(-8,13,4)),second=True)
x=np.linspace(.8,12,401)
plot('2024-q44b',(0,12),(0,14),x,24/x,'xy = 24',[(3,8,(6,5)),(4,6,(7,3))],(range(0,13,2),range(0,15,2)),guides=True)
x=np.linspace(1,8,401)
plot('2025-q44a',(1,8),(-1,13),x,x*x-9*x+20,'y = x² − 9x + 20',[(4,0,(-39,8)),(5,0,(9,5))],(range(1,9),range(0,13,2)))
x=np.linspace(0,7)
plot('2025-q44b',(0,7),(0,350),x,x*50,'d = 50t',[(1.5,75,(8,-3)),(6,300,(-66,0))],(range(0,8),range(0,351,50)),axes=('t (h)','d (km)'),guides=True)
x=np.linspace(0,6)
plot('2026-q44a',(0,6),(-1,10),x,(x-3)**2,'y = (x − 3)²',[(3,0,(4,8))],(range(0,7),range(0,11,2)))
x=np.linspace(-3,18)
plot('2026-q44b',(-3,18),(-2,10),x,x*.5,'y = x/2',[(9,4.5,(6,-12)),(15,7.5,(-48,8))],(range(-3,19,3),range(-2,11,2)),guides=True)
