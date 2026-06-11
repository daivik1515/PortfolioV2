import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface TerminalLine {
  text: string;
  type: 'input' | 'output' | 'error' | 'system';
}

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './about.html',
  styleUrl: './about.css'
})
export class AboutComponent implements OnInit {
  terminalLines = signal<TerminalLine[]>([]);
  currentInput = '';
  
  ngOnInit() {
    this.runIntro();
  }

  async runIntro() {
    this.addSystemLine('INITIALIZING DIAGNOSTIC_TERMINAL.SYS...');
    await this.delay(600);
    this.addCommandLine('systeminfo');
    await this.delay(400);
    this.addOutputLine('Name: Daivik Saharan');
    this.addOutputLine('Role: Full-Stack Software Developer');
    this.addOutputLine('Location: Montreal, QC, Canada');
    this.addOutputLine('Status: Master of Applied Computer Science at Concordia');
    this.addOutputLine('Commands: bio, education, skills, clear');
    this.addSystemLine('DIAGNOSTICS COMPLETE. READY FOR VISITOR INPUT.');
  }

  handleCommand() {
    const input = this.currentInput.trim().toLowerCase();
    if (!input) return;

    this.addCommandLine(this.currentInput);
    this.currentInput = '';

    switch (input) {
      case 'help':
        this.addOutputLine('Available terminal commands:');
        this.addOutputLine('  bio       - Detailed developer biography');
        this.addOutputLine('  education - Academic qualifications and metrics');
        this.addOutputLine('  skills    - Programming languages & systems');
        this.addOutputLine('  clear     - Wipe command terminal buffer');
        break;
      case 'bio':
        this.addOutputLine('Biography details:');
        this.addOutputLine(' - Optimizes web and desktop apps (Ex-Infosys Systems Engineer)');
        this.addOutputLine(' - Created activity tracking tools (Front-End Intern at Alore)');
        this.addOutputLine(' - Mentors students in Java/Algorithms (Concordia TA)');
        break;
      case 'education':
        this.addOutputLine('Academic records:');
        this.addOutputLine(' 1. Concordia University, Montreal, QC');
        this.addOutputLine('    M.A.C.S (Aug 2023 - May 2025) | GPA: 3.77/4.30');
        this.addOutputLine(' 2. University Institute of Engineering & Tech, India');
        this.addOutputLine('    B.Tech in CSE (Aug 2018 - May 2022) | GPA: 9.04/10');
        break;
      case 'skills':
        this.addOutputLine('Core Metrics:');
        this.addOutputLine(' - Langs: C, C++, Java, Python, JavaScript, TypeScript, SQL');
        this.addOutputLine(' - Frameworks: Angular, React, Spring Boot, Node.js, Express');
        this.addOutputLine(' - Ops/Tools: Docker, AWS, Git, JUnit, MongoDB, Oracle');
        break;
      case 'clear':
        this.terminalLines.set([]);
        break;
      default:
        this.addErrorLine(`Command not found: '${input}'. Type 'help' for diagnostics.`);
    }
  }

  private addSystemLine(text: string) {
    this.terminalLines.update(lines => [...lines, { text, type: 'system' }]);
  }

  private addCommandLine(text: string) {
    this.terminalLines.update(lines => [...lines, { text: `visitor@daivik.sys:~$ ${text}`, type: 'input' }]);
  }

  private addOutputLine(text: string) {
    this.terminalLines.update(lines => [...lines, { text, type: 'output' }]);
  }

  private addErrorLine(text: string) {
    this.terminalLines.update(lines => [...lines, { text, type: 'error' }]);
  }

  private delay(ms: number) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}
