export type ShowMessage = (
  text: string,
  duration?: number,
  pauseMusic?: boolean
) => void;

export type GameState = {
  time: number;
  distance: number;
  playerProgress: number;
  choices: Map<string, number>;
};

export type Choice = {
  when: (state: GameState) => boolean;
  value?: number;

  // Send signal
  signal?: (state: GameState) => string;

  message?: string;
  messageDuration?: number;
  messagePauseAudio?: boolean;

  // Or branch into more choices
  choices?: Choice[];
};

export type Event = {
  id: string;
  once: boolean;
  when: (state: GameState) => boolean;
  choices: Choice[];
};

export const events: Event[] = [
    {
        id: "started",
        once: true,

        when: ({ time }) => time >= 30,
        choices: [
            {
                when: ({ distance }) => distance <= 0.1,
                value: 0,
                message: "Beautiful View"
            },
            {
                when: ({ distance }) => distance > 0.1 && distance <= 75,
                choices: [
                    {
                        when: ({ playerProgress }) => playerProgress < 0, 
                        value: 10,
                        message: "It's only natural"
                    },
                    {
                        when: ({ playerProgress }) => playerProgress >= 0, 
                        value: 11,
                        message: "Welcome"
                    }
                ]
            },
            {
                when: ({ distance }) => distance > 75,
                choices: [
                    {
                        when: ({ playerProgress }) => playerProgress < 0,
                        value: 20,
                        message: "You've made a statement"
                    },
                    {
                        when: ({ playerProgress }) => playerProgress >= 0,
                        value: 21,
                        message: "You have plenty of time"
                    }
                ]
            },
        ],
    }
];