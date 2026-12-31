/*
 * Tencent is pleased to support the open source community by making
 * 蓝鲸智云PaaS平台社区版 (BlueKing PaaS Community Edition) available.
 *
 * Copyright (C) 2025 Tencent.  All rights reserved.
 *
 * 蓝鲸智云PaaS平台社区版 (BlueKing PaaS Community Edition) is licensed under the MIT License.
 *
 * License for 蓝鲸智云PaaS平台社区版 (BlueKing PaaS Community Edition):
 *
 * ---------------------------------------------------
 * Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated
 * documentation files (the "Software"), to deal in the Software without restriction, including without limitation
 * the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and
 * to permit persons to whom the Software is furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all copies or substantial portions of
 * the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO
 * THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF
 * CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS
 * IN THE SOFTWARE.
 */

import { mount } from '@vue/test-utils';

import BkSwitcher from '../src/index';

describe('Switcher emits validation', () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('开启与关闭默认布尔开关时均不触发 Invalid event arguments 告警', async () => {
    const warnSpy = jest.spyOn(console, 'warn').mockImplementation(() => {});
    const wrapper = mount(BkSwitcher, {
      props: {
        modelValue: true,
      },
    });

    // true -> false：关闭开关
    await wrapper.trigger('click');
    expect(wrapper.emitted('update:modelValue')).toEqual([[false]]);
    expect(wrapper.emitted('change')).toEqual([[false]]);

    // false -> true：重新打开开关
    await wrapper.setProps({ modelValue: false });
    await wrapper.trigger('click');
    expect(wrapper.emitted('update:modelValue')).toEqual([[false], [true]]);
    expect(wrapper.emitted('change')).toEqual([[false], [true]]);

    const invalidEventWarns = warnSpy.mock.calls.filter(args =>
      args.some(arg => typeof arg === 'string' && arg.includes('Invalid event arguments')),
    );
    expect(invalidEventWarns).toHaveLength(0);
  });

  it('自定义 falseValue 为 0 或空字符串关闭时同样不触发 Invalid event arguments 告警', async () => {
    const warnSpy = jest.spyOn(console, 'warn').mockImplementation(() => {});

    const numberWrapper = mount(BkSwitcher, {
      props: {
        modelValue: 1,
        trueValue: 1,
        falseValue: 0,
      },
    });
    await numberWrapper.trigger('click');
    expect(numberWrapper.emitted('update:modelValue')).toEqual([[0]]);
    expect(numberWrapper.emitted('change')).toEqual([[false]]);

    const stringWrapper = mount(BkSwitcher, {
      props: {
        modelValue: 'on',
        trueValue: 'on',
        falseValue: '',
      },
    });
    await stringWrapper.trigger('click');
    expect(stringWrapper.emitted('update:modelValue')).toEqual([['']]);
    expect(stringWrapper.emitted('change')).toEqual([[false]]);

    const invalidEventWarns = warnSpy.mock.calls.filter(args =>
      args.some(arg => typeof arg === 'string' && arg.includes('Invalid event arguments')),
    );
    expect(invalidEventWarns).toHaveLength(0);
  });

  it('beforeChange 返回 Promise 解析后关闭开关同样不触发告警', async () => {
    const warnSpy = jest.spyOn(console, 'warn').mockImplementation(() => {});
    const beforeChange = jest.fn(() => Promise.resolve(true));

    const wrapper = mount(BkSwitcher, {
      props: {
        modelValue: true,
        beforeChange,
      },
    });

    await wrapper.trigger('click');
    await Promise.resolve();
    await Promise.resolve();

    expect(beforeChange).toHaveBeenCalledWith(false);
    expect(wrapper.emitted('update:modelValue')).toEqual([[false]]);
    expect(wrapper.emitted('change')).toEqual([[false]]);

    const invalidEventWarns = warnSpy.mock.calls.filter(args =>
      args.some(arg => typeof arg === 'string' && arg.includes('Invalid event arguments')),
    );
    expect(invalidEventWarns).toHaveLength(0);
  });
});
