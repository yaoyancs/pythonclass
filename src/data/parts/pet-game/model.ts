/** 与 virtual_pet 项目里的 Pet / Cat / Dog / PetGame 同一套规则。页面上的数字是按这套规则做的交互模拟。 */

export type Kind = 'cat' | 'dog';

export interface PetState {
  id: number;
  kind: Kind;
  name: string;
  energy: number;
  mood: number;
}

export interface GameState {
  pets: PetState[];
  current: number | null;
  count: number;
  nextId: number;
}

export interface Trace {
  code: string;
  selfText: string;
  lookup: string;
  beforeEnergy: number | null;
  beforeMood: number | null;
  afterEnergy: number | null;
  afterMood: number | null;
  output: string;
}

export function validName(name: string): boolean {
  return name.trim().length >= 1 && name.trim().length <= 10;
}

export function speciesOf(kind: Kind): string {
  return kind === 'cat' ? '猫咪' : '狗狗';
}

export function className(kind: Kind): string {
  return kind === 'cat' ? 'Cat' : 'Dog';
}

export function freshGame(): GameState {
  const game: GameState = { pets: [], current: null, count: 0, nextId: 1 };
  adopt(game, 'cat', '橘子');
  adopt(game, 'dog', '团子');
  switchTo(game, 1);
  return game;
}

export function snapshot(game: GameState): GameState {
  return {
    pets: game.pets.map((pet) => ({ ...pet })),
    current: game.current,
    count: game.count,
    nextId: game.nextId,
  };
}

function currentPet(game: GameState): PetState | null {
  if (game.current == null) return null;
  return game.pets[game.current] ?? null;
}

function playActivity(pet: PetState, cost: number, joy: number, message: string): string {
  if (pet.energy < cost) return '能量不足，需要休息。';
  pet.energy -= cost;
  pet.mood = Math.min(100, pet.mood + joy);
  return `${pet.name}${message}`;
}

export function adopt(game: GameState, kind: Kind, name: string): Trace {
  const clean = name.trim();
  if (!validName(clean)) {
    return {
      code: `valid_name(${JSON.stringify(name)})`,
      selfText: '没有创建对象',
      lookup: '普通函数 valid_name，不绑定宠物',
      beforeEnergy: null,
      beforeMood: null,
      afterEnergy: null,
      afterMood: null,
      output: '名字需要 1 到 10 个字符。',
    };
  }
  const pet: PetState = { id: game.nextId, kind, name: clean, energy: 50, mood: 60 };
  game.nextId += 1;
  game.count += 1;
  game.pets.push(pet);
  game.current = game.pets.length - 1;
  const cls = className(kind);
  return {
    code: `game.adopt(${cls}(${JSON.stringify(clean)}))`,
    selfText: `${cls}实例 · ${clean}`,
    lookup: `Pet.__init__，然后 PetGame.adopt`,
    beforeEnergy: null,
    beforeMood: null,
    afterEnergy: 50,
    afterMood: 60,
    output: `领养了${speciesOf(kind)}${clean}。`,
  };
}

export function switchTo(game: GameState, index: number): Trace {
  const ok = index >= 1 && index <= game.pets.length;
  if (!ok) {
    return {
      code: `game.switch(${index})`,
      selfText: 'current 没有改指向',
      lookup: 'PetGame.switch',
      beforeEnergy: null,
      beforeMood: null,
      afterEnergy: null,
      afterMood: null,
      output: '编号不对。',
    };
  }
  game.current = index - 1;
  const pet = game.pets[game.current]!;
  return {
    code: `game.switch(${index})`,
    selfText: `${className(pet.kind)}实例 · ${pet.name}`,
    lookup: 'PetGame.switch 只改 current 的绑定',
    beforeEnergy: pet.energy,
    beforeMood: pet.mood,
    afterEnergy: pet.energy,
    afterMood: pet.mood,
    output: `现在照顾${pet.name}。没有新建对象，也没有复制。`,
  };
}

function touch(game: GameState, code: string, lookup: string, run: (pet: PetState) => string): Trace {
  const pet = currentPet(game);
  if (!pet) {
    return {
      code,
      selfText: '还没有当前宠物',
      lookup,
      beforeEnergy: null,
      beforeMood: null,
      afterEnergy: null,
      afterMood: null,
      output: '还没有宠物。先领养一只。',
    };
  }
  const beforeEnergy = pet.energy;
  const beforeMood = pet.mood;
  const output = run(pet);
  return {
    code,
    selfText: `${className(pet.kind)}实例 · ${pet.name}`,
    lookup,
    beforeEnergy,
    beforeMood,
    afterEnergy: pet.energy,
    afterMood: pet.mood,
    output,
  };
}

export function feed(game: GameState): Trace {
  return touch(game, 'game.current.feed()', 'Pet.feed', (pet) => {
    pet.energy = Math.min(100, pet.energy + 20);
    return `${pet.name}吃饱了！`;
  });
}

export function rest(game: GameState): Trace {
  return touch(game, 'game.current.rest()', 'Pet.rest', (pet) => {
    pet.energy = Math.min(100, pet.energy + 30);
    return `${pet.name}休息了一会儿。`;
  });
}

export function play(game: GameState): Trace {
  const pet = currentPet(game);
  const lookup = pet?.kind === 'dog' ? 'Dog.play → Pet.play_activity' : 'Cat.play → Pet.play_activity';
  return touch(game, 'game.current.play()', lookup, (item) => {
    if (item.kind === 'dog') return playActivity(item, 20, 25, '兴奋地追着飞盘！');
    return playActivity(item, 15, 20, '开心地追着毛线球！');
  });
}

export function speak(game: GameState): Trace {
  const pet = currentPet(game);
  const lookup = pet?.kind === 'dog' ? 'Dog.speak' : 'Cat.speak';
  return touch(game, 'game.current.speak()', lookup, (item) => {
    if (item.kind === 'dog') return `${item.name}：汪汪！`;
    return `${item.name}：喵喵！`;
  });
}

export function show(game: GameState): Trace {
  return touch(game, 'game.current.show()', 'Pet.show', (pet) => {
    return `${pet.name} | ${speciesOf(pet.kind)}\n能量：${pet.energy}/100\n心情：${pet.mood}/100`;
  });
}

export function showAll(game: GameState): Trace {
  if (game.pets.length === 0) {
    return {
      code: 'game.show_all()',
      selfText: '列表是空的',
      lookup: 'PetGame.show_all',
      beforeEnergy: null,
      beforeMood: null,
      afterEnergy: null,
      afterMood: null,
      output: '还没有宠物。',
    };
  }
  const lines = game.pets.map((pet, index) => {
    return `${index + 1}. ${pet.name} | ${speciesOf(pet.kind)}\n能量：${pet.energy}/100\n心情：${pet.mood}/100`;
  });
  const pet = currentPet(game);
  return {
    code: 'game.show_all()',
    selfText: pet ? `current → ${className(pet.kind)}实例 · ${pet.name}` : 'current 是 None',
    lookup: 'PetGame.show_all 里调用每只宠物的 Pet.show',
    beforeEnergy: pet?.energy ?? null,
    beforeMood: pet?.mood ?? null,
    afterEnergy: pet?.energy ?? null,
    afterMood: pet?.mood ?? null,
    output: lines.join('\n'),
  };
}

export type Command =
  | { type: 'feed' | 'rest' | 'play' | 'speak' | 'show' | 'all' }
  | { type: 'adopt'; kind: Kind; name: string }
  | { type: 'switch'; index: number };

export function replayScript(source: string, commands: Command[]): string {
  const head = source.replace(/\nif __name__ == "__main__":\n    main\(\)\s*$/, '\n');
  const lines = [
    'game = PetGame()',
    'game.adopt(Cat("橘子"))',
    'game.adopt(Dog("团子"))',
    'game.switch(1)',
  ];
  for (const command of commands) {
    if (command.type === 'feed') lines.push('game.current.feed()');
    if (command.type === 'rest') lines.push('game.current.rest()');
    if (command.type === 'play') lines.push('game.current.play()');
    if (command.type === 'speak') lines.push('game.current.speak()');
    if (command.type === 'show') lines.push('game.current.show()');
    if (command.type === 'all') lines.push('game.show_all()');
    if (command.type === 'adopt') {
      const cls = command.kind === 'cat' ? 'Cat' : 'Dog';
      lines.push(`game.adopt(${cls}(${JSON.stringify(command.name.trim())}))`);
    }
    if (command.type === 'switch') lines.push(`ok = game.switch(${command.index})`);
  }
  lines.push('pet = game.current');
  lines.push('print("---")');
  lines.push('print(pet.name, pet.energy, pet.mood, type(pet).__name__, Pet.count)');
  return `${head}${lines.join('\n')}\n`;
}
