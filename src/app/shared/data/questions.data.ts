import { Question } from '../models/question.model';
export const QUESTIONS_PART1: Question[] = [
    {
        id: 1, type: 'single-choice',
        text: 'Which type of file system is created by mkfs when it is executed with the block device name only and without any additional parameters?',
        options: [
            { label: 'A', text: 'XFS' }, { label: 'B', text: 'VFAT' }, { label: 'C', text: 'ext2' }, { label: 'D', text: 'ext3' }, { label: 'E', text: 'ext4' }
        ],
        correctAnswers: ['C'], explanation: 'correct answer: C'
    },
    {
        id: 2, type: 'single-choice',
        text: 'Which umask value ensures that new directories can be read, written and listed by their owning user, read and listed by their owning group and are not accessible at all for everyone else?',
        options: [
            { label: 'A', text: '0750' }, { label: 'B', text: '0027' }, { label: 'C', text: '0036' }, { label: 'D', text: '7640' }, { label: 'E', text: '0029' }
        ],
        correctAnswers: ['B'], explanation: 'correct answer: B'
    },
    {
        id: 3, type: 'single-choice',
        text: 'Which of the following commands changes the number of days before the ext3 filesystem on /dev/sda1 has to run through a full filesystem check while booting?',
        options: [
            { label: 'A', text: 'tune2fs -d 200 /dev/sda1' }, { label: 'B', text: 'tune2fs -i 200 /dev/sda1' }, { label: 'C', text: 'tune2fs -c 200 /dev/sda1' }, { label: 'D', text: 'tune2fs -n 200 /dev/sda1' }, { label: 'E', text: 'tune2fs --days 200 /dev/sda1' }
        ],
        correctAnswers: ['B'], explanation: 'correct answer: B'
    },
    {
        id: 4, type: 'single-choice',
        text: 'Which is the default percentage of reserved space for the root user on new ext4 filesystems?',
        options: [
            { label: 'A', text: '10%' }, { label: 'B', text: '3%' }, { label: 'C', text: '15%' }, { label: 'D', text: '0%' }, { label: 'E', text: '5%' }
        ],
        correctAnswers: ['E'], explanation: 'correct answer: E'
    },
    {
        id: 5, type: 'single-choice',
        text: 'Which of the following is true when a file system, which is neither listed in /etc/fstab nor known to system, is mounted manually?',
        options: [
            { label: 'A', text: 'systemd ignores any manual mounts which are not done using the systemctl mount command' },
            { label: 'B', text: 'The command systemctl mountsync can be used to create a mount unit based on the existing mount' },
            { label: 'C', text: 'systemd automatically generates a mount unit and monitors the mount point without changing it' },
            { label: 'D', text: 'Unless a systemd mount unit is created, systemd unmounts the file system after a short period of time' },
            { label: 'E', text: 'systemctl unmount must be used to remove the mount because system opens a file descriptor on the mount point' }
        ],
        correctAnswers: ['C'], explanation: 'correct answer: C'
    },
    {
        id: 6, type: 'fill-in',
        text: 'Which program updates the database that is used by the locate command? (Specify ONLY the command without any path or parameters).',
        correctAnswers: ['updatedb'], explanation: 'correct answer: updatedb'
    },
    {
        id: 7, type: 'single-choice',
        text: 'What does the command mount --bind do?',
        options: [
            { label: 'A', text: 'It makes the contents of one directory available in another directory' },
            { label: 'B', text: 'It mounts all available filesystems to the current directory' },
            { label: 'C', text: 'It mounts all user mountable filesystems to the user\'s home directory' },
            { label: 'D', text: 'It mounts all file systems listed in /etc/fstab which have the option userbind set' },
            { label: 'E', text: 'It permanently mounts a regular file to a directory' }
        ],
        correctAnswers: ['A'], explanation: 'correct answer: A'
    },
    {
        id: 8, type: 'single-choice',
        text: 'Consider the following output from the command ls -i:\n 525385 a.txt\nHow would a new file named c.txt be created with the same inode number as a.txt (Inode 525385)?',
        options: [
            { label: 'A', text: 'ln -h a.txt c.txt' }, { label: 'B', text: 'ln c.txt a.txt' }, { label: 'C', text: 'ln a.txt c.txt' }, { label: 'D', text: 'ln -f c.txt a.txt' }, { label: 'E', text: 'ln -i 525385 c.txt' }
        ],
        correctAnswers: ['C'], explanation: 'correct answer: C'
    },
    {
        id: 9, type: 'multiple-choice',
        text: 'Consider the following directory:\n drwxrwxr-x 2 root sales 4096 Jan 1 15:21 sales\nWhich command ensures new files created within the directory sales are owned by the group sales? (Choose two.)',
        options: [
            { label: 'A', text: 'chmod g+s sales' }, { label: 'B', text: 'setpol -R newgroup=sales sales' }, { label: 'C', text: 'chgrp -p sales sales' }, { label: 'D', text: 'chown --persistent *.sales sales' }, { label: 'E', text: 'chmod 2775 sales' }
        ],
        correctAnswers: ['A', 'E'], explanation: 'correct answer: A E'
    },
    {
        id: 10, type: 'multiple-choice',
        text: 'In order to display all currently mounted filesystems, which of the following commands could be used? (Choose two.)',
        options: [
            { label: 'A', text: 'cat /proc/self/mounts' }, { label: 'B', text: 'free' }, { label: 'C', text: 'lsmounts' }, { label: 'D', text: 'mount' }, { label: 'E', text: 'cat /proc/filesystems' }
        ],
        correctAnswers: ['A', 'D'], explanation: 'correct answer: A D'
    },
    {
        id: 11, type: 'fill-in',
        text: 'Which command displays the current disk space usage for all mounted file systems? (Specify ONLY the command without any path or parameters.)',
        correctAnswers: ['df'], explanation: 'correct answer: df'
    },
    {
        id: 12, type: 'single-choice',
        text: 'Which chown command changes the ownership to dave and the group to staff on a file named data.txt?',
        options: [
            { label: 'A', text: 'chown dave/staff data.txt' }, { label: 'B', text: 'chown -u dave -g staff data.txt' }, { label: 'C', text: 'chown --user dave --group staff data.txt' }, { label: 'D', text: 'chown dave+staff data.txt' }, { label: 'E', text: 'chown dave:staff data.txt' }
        ],
        correctAnswers: ['E'], explanation: 'correct answer: E'
    },
    {
        id: 13, type: 'single-choice',
        text: 'When considering the use of hard links, what are valid reasons not to use hard links?',
        options: [
            { label: 'A', text: 'Hard links are not available on all Linux systems because traditional filesystems, such as ext4, do not support them' },
            { label: 'B', text: 'Each hard link has individual ownership, permissions and ACLs which can lead to unintended disclosure of file content' },
            { label: 'C', text: 'Hard links are specific to one filesystem and cannot point to files on another filesystem' },
            { label: 'D', text: 'If users other than root should be able to create hard links, suln has to be installed and configured' },
            { label: 'E', text: 'When a hard linked file is changed, a copy of the file is created and consumes additional space' }
        ],
        correctAnswers: ['C'], explanation: 'correct answer: C'
    },
    {
        id: 14, type: 'single-choice',
        text: 'In compliance with the FHS, in which of the directories are man pages found?',
        options: [
            { label: 'A', text: '/opt/man/' }, { label: 'B', text: '/usr/doc/' }, { label: 'C', text: '/usr/share/man/' }, { label: 'D', text: '/var/pkg/man' }, { label: 'E', text: '/var/man/' }
        ],
        correctAnswers: ['C'], explanation: 'correct answer: C'
    },
    {
        id: 15, type: 'fill-in',
        text: 'Which file in the /proc filesystem lists parameters passed from the bootloader to the kernel? (Specify the file name only without any path.)',
        correctAnswers: ['cmdline'], explanation: 'correct answer: cmdline', alternativeAnswers: ['/proc/cmdline']
    },
    {
        id: 16, type: 'single-choice',
        text: 'What is the process ID number of the init process on a System V init based system?',
        options: [
            { label: 'A', text: '-1' }, { label: 'B', text: '0' }, { label: 'C', text: '1' }, { label: 'D', text: 'It is different with each reboot' }, { label: 'E', text: 'It is set to the current run level' }
        ],
        correctAnswers: ['C'], explanation: 'correct answer: C'
    },
    {
        id: 17, type: 'single-choice',
        text: 'Which daemon handles power management events on a Linux system?',
        options: [
            { label: 'A', text: 'acpid' }, { label: 'B', text: 'batteryd' }, { label: 'C', text: 'pwrmgntd' }, { label: 'D', text: 'psd' }, { label: 'E', text: 'inetd' }
        ],
        correctAnswers: ['A'], explanation: 'correct answer: A'
    },
    {
        id: 18, type: 'multiple-choice',
        text: 'Which of the following statements are true about the boot sequence of a PC using a BIOS? (Choose two.)',
        options: [
            { label: 'A', text: 'Some parts of the boot process can be configured from the BIOS' },
            { label: 'B', text: 'Linux does not require the assistance of the BIOS to boot a computer' },
            { label: 'C', text: 'The BIOS boot process starts only if secondary storage, such as the hard disk, is functional' },
            { label: 'D', text: 'The BIOS initiates the boot process after turning the computer on' },
            { label: 'E', text: 'The BIOS is started by loading hardware drivers from secondary storage, such as the hard disk' }
        ],
        correctAnswers: ['A', 'D'], explanation: 'correct answer: A D'
    },
    {
        id: 19, type: 'multiple-choice',
        text: 'What is true regarding UEFI firmware? (Choose two.)',
        options: [
            { label: 'A', text: 'It can read and interpret partition tables' },
            { label: 'B', text: 'It can use and read certain file systems' },
            { label: 'C', text: 'It stores its entire configuration on the /boot/ partition' },
            { label: 'D', text: 'It is stored in a special area within the GPT metadata' },
            { label: 'E', text: 'It is loaded from a fixed boot disk position' }
        ],
        correctAnswers: ['A', 'B'], explanation: 'correct answer: A B'
    },
    {
        id: 20, type: 'single-choice',
        text: 'A faulty kernel module is causing issues with a network interface card. Which of the following actions ensures that this module is not loaded automatically when the system boots?',
        options: [
            { label: 'A', text: 'Using lsmod --remove --autoclean without specifying the name of a specific module' },
            { label: 'B', text: 'Using modinfo -k followed by the name of the offending module' },
            { label: 'C', text: 'Using modprobe -r followed by the name of the offending module' },
            { label: 'D', text: 'Adding a blacklist line including the name of the offending module to the file /etc/modprobe.d/blacklist.conf' },
            { label: 'E', text: 'Deleting the kernel module\'s directory from the file system and recompiling the kernel, including its modules' }
        ],
        correctAnswers: ['D'], explanation: 'correct answer: D'
    },
    {
        id: 21, type: 'multiple-choice',
        text: 'When is the content of the kernel ring buffer reset? (Choose two.)',
        options: [
            { label: 'A', text: 'When the ring buffer is explicitly reset using the command dmesg --clear' },
            { label: 'B', text: 'When the ring buffer is read using dmesg without any additional parameters' },
            { label: 'C', text: 'When a configurable amount of time, 15 minutes by default, has passed' },
            { label: 'D', text: 'When the kernel loads a previously unloaded kernel module' },
            { label: 'E', text: 'When the system is shut down or rebooted' }
        ],
        correctAnswers: ['A', 'E'], explanation: 'correct answer: A E'
    },
    {
        id: 22, type: 'single-choice',
        text: 'What is the first program the Linux kernel starts at boot time when using System V init?',
        options: [
            { label: 'A', text: '/lib/init.so' }, { label: 'B', text: '/proc/sys/kernel/init' }, { label: 'C', text: '/etc/rc.d/rcinit' }, { label: 'D', text: '/sbin/init' }, { label: 'E', text: '/boot/init' }
        ],
        correctAnswers: ['D'], explanation: 'correct answer: D'
    },
    {
        id: 23, type: 'single-choice',
        text: 'A Debian package creates several files during its installation. Which of the following commands searches for packages owning the file /etc/debian_version?',
        options: [
            { label: 'A', text: 'apt-get search /etc/debian_version' }, { label: 'B', text: 'apt -r /etc/debian_version' }, { label: 'C', text: 'find /etc/debian_version -dpkg' }, { label: 'D', text: 'dpkg -S /etc/debian_version' }, { label: 'E', text: 'apt-file /etc/debian_version' }
        ],
        correctAnswers: ['D'], explanation: 'correct answer: D'
    },
    {
        id: 24, type: 'single-choice',
        text: 'What is contained on the EFI System Partition?',
        options: [
            { label: 'A', text: 'The Linux root file system' }, { label: 'B', text: 'The first stage boot loader' }, { label: 'C', text: 'The default swap space file' }, { label: 'D', text: 'The Linux default shell binaries' }, { label: 'E', text: 'The user home directories' }
        ],
        correctAnswers: ['B'], explanation: 'correct answer: B'
    },
    {
        id: 25, type: 'multiple-choice',
        text: 'Which of the following directories on a 64 bit Linux system typically contain shared libraries? (Choose two.)',
        options: [
            { label: 'A', text: '~/.lib64/' }, { label: 'B', text: '/usr/lib64/' }, { label: 'C', text: '/var/lib64/' }, { label: 'D', text: '/lib64/' }, { label: 'E', text: '/opt/lib64/' }
        ],
        correctAnswers: ['B', 'D'], explanation: 'correct answer: B D'
    },
    {
        id: 26, type: 'multiple-choice',
        text: 'Which of the following files exist in a standard GRUB 2 installation? (Choose two.)',
        options: [
            { label: 'A', text: '/boot/grub/stages/stage0' }, { label: 'B', text: '/boot/grub/i386-pc/lvm.mod' }, { label: 'C', text: '/boot/grub/fstab' }, { label: 'D', text: '/boot/grub/grub.cfg' }, { label: 'E', text: '/boot/grub/linux/vmlinuz' }
        ],
        correctAnswers: ['B', 'D'], explanation: 'correct answer: B D'
    },
    {
        id: 27, type: 'single-choice',
        text: 'Which of the following commands installs all packages with a name ending with the string foo?',
        options: [
            { label: 'A', text: 'zypper get "*foo"' }, { label: 'B', text: 'zypper update "foo?"' }, { label: 'C', text: 'zypper force "foo*"' }, { label: 'D', text: 'zypper install "*foo"' }, { label: 'E', text: 'zypper add ".*foo"' }
        ],
        correctAnswers: ['D'], explanation: 'correct answer: D'
    },
    {
        id: 28, type: 'multiple-choice',
        text: 'Which of the following properties of a Linux system should be changed when a virtual machine is cloned? (Choose two.)',
        options: [
            { label: 'A', text: 'The partitioning scheme' }, { label: 'B', text: 'The file system' }, { label: 'C', text: 'The D-Bus Machine ID' }, { label: 'D', text: 'The permissions of /root/' }, { label: 'E', text: 'The SSH host keys' }
        ],
        correctAnswers: ['C', 'E'], explanation: 'correct answer: C E'
    },
    {
        id: 29, type: 'single-choice',
        text: 'Which of the following commands installs GRUB 2 into the master boot record on the third hard disk?',
        options: [
            { label: 'A', text: 'grub2 install /dev/sdc' }, { label: 'B', text: 'grub-mkrescue /dev/sdc' }, { label: 'C', text: 'grub-mbrinstall /dev/sdc' }, { label: 'D', text: 'grub-setup /dev/sdc' }, { label: 'E', text: 'grub-install /dev/sdc' }
        ],
        correctAnswers: ['E'], explanation: 'correct answer: E'
    },
    {
        id: 30, type: 'single-choice',
        text: 'Which of the following partition types is used for Linux swap spaces when partitioning hard disk drives?',
        options: [
            { label: 'A', text: '7' }, { label: 'B', text: '82' }, { label: 'C', text: '83' }, { label: 'D', text: '8e' }, { label: 'E', text: 'fd' }
        ],
        correctAnswers: ['B'], explanation: 'correct answer: B'
    },
    {
        id: 31, type: 'multiple-choice',
        text: 'What is true regarding the configuration of yum? (Choose two.)',
        options: [
            { label: 'A', text: 'Changes to the repository configuration become active after running yum confupdate' },
            { label: 'B', text: 'Changes to the yum configuration become active after restarting the yumd service' },
            { label: 'C', text: 'The configuration of package repositories can be divided into multiple files' },
            { label: 'D', text: 'Repository configurations can include variables such as $basearch or $releasever' },
            { label: 'E', text: 'In case /etc/yum.repos.d/ contains files, /etc/yum.conf is ignored' }
        ],
        correctAnswers: ['C', 'D'], explanation: 'correct answer: C D'
    },
    {
        id: 32, type: 'single-choice',
        text: 'Which of the following apt-get subcommands installs the newest versions of all currently installed packages?',
        options: [
            { label: 'A', text: 'auto-update' }, { label: 'B', text: 'dist-upgrade' }, { label: 'C', text: 'full-upgrade' }, { label: 'D', text: 'install' }, { label: 'E', text: 'update' }
        ],
        correctAnswers: ['B'], explanation: 'correct answer: B'
    },
    {
        id: 33, type: 'single-choice',
        text: 'Which command uninstalls a package but keeps its configuration files in case the package is re-installed?',
        options: [
            { label: 'A', text: 'dpkg -s pkgname' }, { label: 'B', text: 'dpkg -L pkgname' }, { label: 'C', text: 'dpkg -P pkgname' }, { label: 'D', text: 'dpkg -v pkgname' }, { label: 'E', text: 'dpkg -r pkgname' }
        ],
        correctAnswers: ['E'], explanation: 'correct answer: E'
    },
    {
        id: 34, type: 'single-choice',
        text: 'Which of the following commands lists the dependencies of the RPM package file foo.rpm?',
        options: [
            { label: 'A', text: 'rpm -qpR foo.rpm' }, { label: 'B', text: 'rpm -dep foo' }, { label: 'C', text: 'rpm -ld foo.rpm' }, { label: 'D', text: 'rpm -R foo.rpm' }, { label: 'E', text: 'rpm -pD foo' }
        ],
        correctAnswers: ['A'], explanation: 'correct answer: A'
    },
    {
        id: 35, type: 'single-choice',
        text: 'What is the maximum niceness value that a regular user can assign to a process with the nice command when executing a new process?',
        options: [
            { label: 'A', text: '9' }, { label: 'B', text: '15' }, { label: 'C', text: '19' }, { label: 'D', text: '49' }, { label: 'E', text: '99' }
        ],
        correctAnswers: ['C'], explanation: 'correct answer: C'
    },
    {
        id: 36, type: 'multiple-choice',
        text: 'Which of the following commands list all files and directories within the /tmp/ directory and its subdirectories which are owned by the user root? (Choose two.)',
        options: [
            { label: 'A', text: 'find /tmp -user root -print' }, { label: 'B', text: 'find -path /tmp -uid root' }, { label: 'C', text: 'find /tmp -uid root -print' }, { label: 'D', text: 'find /tmp -user root' }, { label: 'E', text: 'find -path /tmp -user root -print' }
        ],
        correctAnswers: ['A', 'D'], explanation: 'correct answer: A D'
    },
    {
        id: 37, type: 'multiple-choice',
        text: 'Which of the following are valid stream redirection operators within Bash? (Choose two.)',
        options: [
            { label: 'A', text: '<' }, { label: 'B', text: '#>' }, { label: 'C', text: '%>' }, { label: 'D', text: '>>>' }, { label: 'E', text: '2>&1' }
        ],
        correctAnswers: ['A', 'E'], explanation: 'correct answer: A E'
    },
    {
        id: 38, type: 'single-choice',
        text: 'Which of the following vi commands deletes two lines, the current and the following line?',
        options: [
            { label: 'A', text: 'd2' }, { label: 'B', text: '2d' }, { label: 'C', text: '2dd' }, { label: 'D', text: 'dd2' }, { label: 'E', text: 'de12' }
        ],
        correctAnswers: ['C'], explanation: 'correct answer: C'
    },
    {
        id: 39, type: 'single-choice',
        text: 'The command dbmaint & was used to run dbmaint in the background. However, dbmaint is terminated after logging out of the system. Which alternative dbmaint invocation lets dbmaint continue to run, even when the user, running the program, logs out?',
        options: [
            { label: 'A', text: 'job -b dmaint' }, { label: 'B', text: 'dbmaint &>/dev/pts/null' }, { label: 'C', text: 'nohup dbmaint &' }, { label: 'D', text: 'bg dbmaint' }, { label: 'E', text: 'wait dbmaint' }
        ],
        correctAnswers: ['C'], explanation: 'correct answer: C'
    },
    {
        id: 40, type: 'multiple-choice',
        text: 'From a Bash shell, which of the following commands directly execute the instructions from the file /usr/local/bin/runme.sh without starting a subshell? (Choose two.)',
        options: [
            { label: 'A', text: 'source /usr/local/bin/runme.sh' }, { label: 'B', text: '/usr/local/bin/runme.sh' }, { label: 'C', text: '/bin/bash /usr/local/bin/runme.sh' }, { label: 'D', text: '. /usr/local/bin/runme.sh' }, { label: 'E', text: 'run /usr/local/bin/runme.sh' }
        ],
        correctAnswers: ['A', 'D'], explanation: 'correct answer: A D'
    },
    {
        id: 41, type: 'fill-in',
        text: 'Which program runs a command in specific intervals and refreshes the display of the program\'s output? (Specify ONLY the command without any path or parameters.)',
        correctAnswers: ['watch'], explanation: 'correct answer: watch'
    },
    {
        id: 42, type: 'single-choice',
        text: 'Immediately after deleting 3 lines of text in vi and moving the cursor to a different line, which single character command will insert the deleted content below the current line?',
        options: [
            { label: 'A', text: 'i (lowercase)' }, { label: 'B', text: 'p (lowercase)' }, { label: 'C', text: 'P (uppercase)' }, { label: 'D', text: 'U (uppercase)' }, { label: 'E', text: 'u (lowercase)' }
        ],
        correctAnswers: ['B'], explanation: 'correct answer: B'
    },
    {
        id: 43, type: 'single-choice',
        text: 'Which of the following commands changes all CR-LF line breaks in the text file userlist.txt to Linux standard LF line breaks and stores the result in newlist.txt?',
        options: [
            { label: 'A', text: "tr -d '\\r' < userlist.txt > newlist.txt" },
            { label: 'B', text: "tr -c '\\n\\r' '' <newlist.txt> userlist.txt" },
            { label: 'C', text: "tr '\\r\\n' '' <userlist.txt> newlist.txt" },
            { label: 'D', text: "tr '\\r' '\\n' userlist.txt newlist.txt" },
            { label: 'E', text: "tr -s '/^M/^J/' userlist.txt newlist.txt" }
        ],
        correctAnswers: ['A'], explanation: 'correct answer: A'
    },
    {
        id: 44, type: 'single-choice',
        text: 'Given the following input stream:\n txt1.txt\n atxt.txt\n txtB.txt\nWhich of the following regular expressions turns this input stream into the following output stream?\n txt1.bak.txt\n atxt.bak.txt\n txtB.bak.txt',
        options: [
            { label: 'A', text: 's/^.txt/.bak/' }, { label: 'B', text: 's/txt/bak.txt/' }, { label: 'C', text: 's/txt$/bak.txt/' }, { label: 'D', text: 's/^txt$/.bak^/' }, { label: 'E', text: 's/[.txt]/.bak$1/' }
        ],
        correctAnswers: ['C'], explanation: 'correct answer: C'
    },
    {
        id: 45, type: 'single-choice',
        text: 'Which command must be entered before exiting vi to save the current file as filea.txt?',
        options: [
            { label: 'A', text: '%s filea.txt' }, { label: 'B', text: '%w filea.txt' }, { label: 'C', text: ':save filea.txt' }, { label: 'D', text: ':w filea.txt' }, { label: 'E', text: ':s filea.txt' }
        ],
        correctAnswers: ['D'], explanation: 'correct answer: D'
    },
    {
        id: 46, type: 'single-choice',
        text: 'Which of the following signals is sent to a process when the key combination Ctrl+C is pressed on the keyboard?',
        options: [
            { label: 'A', text: 'SIGTERM' }, { label: 'B', text: 'SIGCONT' }, { label: 'C', text: 'SIGSTOP' }, { label: 'D', text: 'SIGKILL' }, { label: 'E', text: 'SIGINT' }
        ],
        correctAnswers: ['E'], explanation: 'correct answer: E'
    },
    {
        id: 47, type: 'single-choice',
        text: 'Which of the following commands displays the output of the foo command on the screen and also writes it to a file called /tmp/foodata?',
        options: [
            { label: 'A', text: 'foo | less /tmp/foodata' }, { label: 'B', text: 'foo | cp /tmp/foodata' }, { label: 'C', text: 'foo > /tmp/foodata' }, { label: 'D', text: 'foo | tee /tmp/foodata' }, { label: 'E', text: 'foo > stdout >> /tmp/foodata' }
        ],
        correctAnswers: ['D'], explanation: 'correct answer: D'
    },
    {
        id: 48, type: 'single-choice',
        text: "What output will be displayed when the user fred executes the following command?\n  echo 'fred $USER'",
        options: [
            { label: 'A', text: 'fred fred' }, { label: 'B', text: 'fred /home/fred/' }, { label: 'C', text: "'fred $USER'" }, { label: 'D', text: 'fred $USER' }, { label: 'E', text: "'fred fred'" }
        ],
        correctAnswers: ['D'], explanation: 'correct answer: D'
    },
    {
        id: 49, type: 'single-choice',
        text: 'Which of the following commands displays the path to the executable file that would be executed when the command foo is invoked?',
        options: [
            { label: 'A', text: 'lsattr foo' }, { label: 'B', text: 'apropos foo' }, { label: 'C', text: 'locate foo' }, { label: 'D', text: 'whatis foo' }, { label: 'E', text: 'which foo' }
        ],
        correctAnswers: ['E'], explanation: 'correct answer: E'
    },
    {
        id: 50, type: 'single-choice',
        text: 'When redirecting the output of find to the xargs command, what option to find is useful if the filenames contain spaces?',
        options: [
            { label: 'A', text: '-rep-space' }, { label: 'B', text: '-printnul' }, { label: 'C', text: '-nospace' }, { label: 'D', text: '-ignore-space' }, { label: 'E', text: '-print0' }
        ],
        correctAnswers: ['E'], explanation: 'correct answer: E'
    },
    {
        id: 51, type: 'multiple-choice',
        text: 'Which of the following commands can be used to determine how long the system has been running? (Choose two.)',
        options: [
            { label: 'A', text: 'uptime' }, { label: 'B', text: 'up' }, { label: 'C', text: 'time --up' }, { label: 'D', text: 'uname -u' }, { label: 'E', text: 'top' }
        ],
        correctAnswers: ['A', 'E'], explanation: 'correct answer: A E'
    },
    {
        id: 52, type: 'single-choice',
        text: 'What is true regarding the command\n  ls > files\nif files does not exist?',
        options: [
            { label: 'A', text: 'The output of ls is printed to the terminal' },
            { label: 'B', text: 'files is created and contains the output of ls' },
            { label: 'C', text: 'An error message is shown and ls is not executed' },
            { label: 'D', text: 'The command files is executed and receives the output of ls' },
            { label: 'E', text: 'Any output of ls is discarded' }
        ],
        correctAnswers: ['B'], explanation: 'correct answer: B'
    },
    {
        id: 53, type: 'single-choice',
        text: "Which of the following files, located in a user's home directory, contains the Bash history?",
        options: [
            { label: 'A', text: '.bashrc_history' }, { label: 'B', text: '.bash_histfile' }, { label: 'C', text: '.history' }, { label: 'D', text: '.bash_history' }, { label: 'E', text: '.history_bash' }
        ],
        correctAnswers: ['D'], explanation: 'correct answer: D'
    },
    {
        id: 54, type: 'multiple-choice',
        text: 'Which wildcards will match the following filenames? (Choose two.)\n ttyS0\n ttyS1\n ttyS2',
        options: [
            { label: 'A', text: 'ttyS[1-5]' }, { label: 'B', text: 'tty?[0-5]' }, { label: 'C', text: 'tty*2' }, { label: 'D', text: 'tty[A-Z][012]' }, { label: 'E', text: 'tty[Ss][02]' }
        ],
        correctAnswers: ['B', 'D'], explanation: 'correct answer: B D'
    },
    {
        id: 55, type: 'single-choice',
        text: 'Which of the following commands redirects the output of ls to standard error?',
        options: [
            { label: 'A', text: 'ls >-1' }, { label: 'B', text: 'ls <<ERR' }, { label: 'C', text: 'ls >&2' }, { label: 'D', text: 'ls >>2' }, { label: 'E', text: 'ls |error' }
        ],
        correctAnswers: ['C'], explanation: 'correct answer: C'
    },
    {
        id: 56, type: 'single-choice',
        text: 'Which of the following commands displays the contents of a gzip compressed tar archive?',
        options: [
            { label: 'A', text: 'gzip archive.tgz | tar xvf' }, { label: 'B', text: 'tar -fzt archive.tgz' }, { label: 'C', text: 'gzip -d archive.tgz | tar tvf' }, { label: 'D', text: 'tar cf archive.tgz' }, { label: 'E', text: 'tar ztf archive.tgz' }
        ],
        correctAnswers: ['E'], explanation: 'correct answer: E'
    },
    {
        id: 57, type: 'single-choice',
        text: 'Which of the following commands prints a list of usernames (first column) and their primary group (fourth column) from the /etc/passwd file?',
        options: [
            { label: 'A', text: 'fmt -f 1,4 /etc/passwd' }, { label: 'B', text: 'cut -d : -f 1,4 /etc/passwd' }, { label: 'C', text: 'sort -t : -k 1,4 /etc/passwd' }, { label: 'D', text: 'paste -f 1,4 /etc/passwd' }, { label: 'E', text: 'split -c 1,4 /etc/passwd' }
        ],
        correctAnswers: ['B'], explanation: 'correct answer: B'
    },
    {
        id: 58, type: 'single-choice',
        text: 'Which of the following regular expressions represents a single upper-case letter?',
        options: [
            { label: 'A', text: ':UPPER:' }, { label: 'B', text: '[A-Z]' }, { label: 'C', text: '!a-z' }, { label: 'D', text: '%C' }, { label: 'E', text: '{AZ}' }
        ],
        correctAnswers: ['B'], explanation: 'correct answer: B'
    },
    {
        id: 59, type: 'fill-in',
        text: 'Which command is used to start another command with a given nice level? (Specify ONLY the command without any path or parameters.)',
        correctAnswers: ['nice'], explanation: 'correct answer: nice'
    },
    {
        id: 60, type: 'single-choice',
        text: 'Given a log file loga.log with timestamps of the format DD/MM/YYYY:hh:mm:ss, which command filters out all log entries in the time period between 8:00 am and 8:59 am?',
        options: [
            { label: 'A', text: "grep -E ':08:[09]+:[09]+' loga.log" },
            { label: 'B', text: "grep -E ':08:[00]+' loga.log" },
            { label: 'C', text: "grep -E loga.log ':08:[0-9]+:[0-9]+'" },
            { label: 'D', text: "grep loga.log ':08:[0-9]:[0-9]'" },
            { label: 'E', text: "grep -E ':08:[0-9]+:[0-9]+' loga.log" }
        ],
        correctAnswers: ['E'], explanation: 'correct answer: E'
    }
];


